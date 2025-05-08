import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateNewUser = mutation({
    args: {
        name: v.string(),
        email: v.string(),
        pictureURL: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db.query("users")
            .filter(q => q.eq(q.field("email"), args.email))
            .collect();

        const userData = {
            name: args.name,
            email: args.email,
            pictureURL: args?.pictureURL,
            credits: 10,
        };

        if (!user[0]?.email) {
            // Create new user
            const result = await ctx.db.insert("users", userData);
            return { ...userData, _id: result };
        }

        // Update existing user while preserving their current credits
        const existingUser = user[0];
        const updatedUser = {
            ...userData,
            credits: existingUser.credits || 10, // Fallback to 10 if credits somehow became undefined
            _id: existingUser._id,
        };
        
        await ctx.db.patch(existingUser._id, updatedUser);
        return updatedUser;
    },
});

export const purchaseCredits = mutation({
    args: {
        userId: v.id("users"),
        credits: v.number(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        if (!user) {
            throw new Error("User not found");
        }

        // Update user's credits
        const updatedUser = await ctx.db.patch(args.userId, {
            credits: (user.credits || 0) + args.credits
        });

        return updatedUser;
    }
});

export const createPaymentRequest = mutation({
    args: {
        userId: v.id("users"),
        credits: v.number(),
        cost: v.number(),
        status: v.string(),
        paymentAmount: v.number(),
        createdAt: v.number(),
        // Optional fields that will be updated later
        upiId: v.optional(v.string()),
        paymentTimestamp: v.optional(v.string()),
        transactionId: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const { userId, credits, cost, status, paymentAmount, createdAt } = args;

        // Validate payment amount
        const expectedAmount = cost * 80; // Cost in INR
        if (paymentAmount !== expectedAmount) {
            throw new Error(`Invalid payment amount. Expected ₹${expectedAmount}, got ₹${paymentAmount}`);
        }

        // Create new payment request with required fields
        const paymentRequest = await ctx.db.insert("paymentRequests", {
            userId,
            credits,
            cost,
            status,
            paymentAmount,
            createdAt
        });

        return paymentRequest;
    }
});

// Function to verify UPI transaction format
function isValidUPITransaction(transactionId) {
    // UPI transaction IDs are typically alphanumeric and may include some special characters
    // They are usually between 12-36 characters
    const upiRegex = /^[a-zA-Z0-9._-]{12,36}$/;
    return upiRegex.test(transactionId);
}

export const verifyPayment = mutation({
    args: {
        paymentRequestId: v.id("paymentRequests"),
        transactionId: v.string(),
        upiId: v.string(),
        paymentTimestamp: v.string(),
        paymentAmount: v.number()
    },
    handler: async (ctx, args) => {
        const paymentRequest = await ctx.db.get(args.paymentRequestId);
        if (!paymentRequest) {
            throw new Error("Payment request not found");
        }

        if (paymentRequest.status !== "pending") {
            throw new Error("Payment request is not pending");
        }

        // Validate transaction ID format
        if (!isValidUPITransaction(args.transactionId)) {
            throw new Error("Invalid UPI transaction ID format");
        }

        // Update payment request with verification details
        await ctx.db.patch(args.paymentRequestId, {
            transactionId: args.transactionId,
            upiId: args.upiId,
            paymentTimestamp: args.paymentTimestamp,
            paymentAmount: args.paymentAmount
        });

        // The credits will be added only after admin verification
        return { 
            success: true, 
            message: "Payment details submitted. Credits will be added after verification." 
        };
    }
});

// Admin-only function to approve payments
export const adminVerifyPayment = mutation({
    args: {
        paymentRequestId: v.id("paymentRequests"),
        adminId: v.id("users"),
    },
    handler: async (ctx, args) => {
        // Get the admin user
        const admin = await ctx.db.get(args.adminId);
        if (!admin?.isAdmin) {
            throw new Error("Unauthorized: Admin access required");
        }

        const paymentRequest = await ctx.db.get(args.paymentRequestId);
        if (!paymentRequest) {
            throw new Error("Payment request not found");
        }

        if (paymentRequest.status !== "pending") {
            throw new Error("Payment request is not pending");
        }

        // Update payment request status
        await ctx.db.patch(args.paymentRequestId, {
            status: "verified",
            verifiedAt: Date.now(),
            verifiedBy: args.adminId,
        });

        // Add credits to user
        const user = await ctx.db.get(paymentRequest.userId);
        if (!user) {
            throw new Error("User not found");
        }

        await ctx.db.patch(paymentRequest.userId, {
            credits: (user.credits || 0) + paymentRequest.credits
        });

        return { success: true };
    }
});

// Admin-only function to reject payments
export const adminRejectPayment = mutation({
    args: {
        paymentRequestId: v.id("paymentRequests"),
        adminId: v.id("users"),
        reason: v.string(),
    },
    handler: async (ctx, args) => {
        // Get the admin user
        const admin = await ctx.db.get(args.adminId);
        if (!admin?.isAdmin) {
            throw new Error("Unauthorized: Admin access required");
        }

        const paymentRequest = await ctx.db.get(args.paymentRequestId);
        if (!paymentRequest) {
            throw new Error("Payment request not found");
        }

        if (paymentRequest.status !== "pending") {
            throw new Error("Payment request is not pending");
        }

        // Update payment request status
        await ctx.db.patch(args.paymentRequestId, {
            status: "rejected",
            verifiedAt: Date.now(),
            verifiedBy: args.adminId,
            rejectionReason: args.reason,
        });

        return { success: true };
    }
});

// Query to get payment request status
export const getPaymentRequestStatus = query({
    args: { paymentRequestId: v.id("paymentRequests") },
    handler: async (ctx, args) => {
        const request = await ctx.db.get(args.paymentRequestId);
        if (!request) {
            throw new Error("Payment request not found");
        }
        return {
            status: request.status,
            rejectionReason: request.rejectionReason,
            verifiedAt: request.verifiedAt,
        };
    }
});

export const getPendingPaymentRequest = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        const requests = await ctx.db
            .query("paymentRequests")
            .filter(q => q.and(
                q.eq(q.field("userId"), args.userId),
                q.eq(q.field("status"), "pending")
            ))
            .order("desc")
            .first();
        return requests;
    }
});

export const getUserCredits = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        return user?.credits || 0;
    }
});