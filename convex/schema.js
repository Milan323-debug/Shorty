import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        name: v.string(),
        email: v.string(),
        pictureURL: v.string(),
        credits: v.number(),
        isAdmin: v.optional(v.boolean()),
    }).index("by_email", ["email"]),
    
    paymentRequests: defineTable({
        userId: v.id("users"),
        credits: v.number(),
        cost: v.number(),
        status: v.string(), // pending, verified, rejected
        transactionId: v.optional(v.string()),
        upiId: v.optional(v.string()), // Sender's UPI ID - optional initially
        paymentAmount: v.optional(v.number()), // Amount paid in INR
        paymentTimestamp: v.optional(v.string()), // When user made the payment - optional initially
        createdAt: v.number(),
        verifiedAt: v.optional(v.number()),
        verifiedBy: v.optional(v.id("users")), // Admin who verified the payment
        rejectionReason: v.optional(v.string()),
    }).index("by_userId", ["userId"])
     .index("by_status", ["status"])
     .index("by_transactionId", ["transactionId"]),

    videoData: defineTable({
        title: v.string(),
        topic: v.string(),
        script: v.string(),
        videoStyle: v.string(),
        voice: v.string(),
        uid: v.id("users"),
        createdBy: v.string(),
        status: v.string(),
        audioUrl: v.optional(v.union(v.string(), v.null())),
        captionJson: v.any(),  // Stores the actual captions timing data as a stringified array
        images: v.optional(v.union(v.string(), v.null())), // Allow both string and null values
        downloadUrl: v.optional(v.any()), // Updated to allow null values
        errorMessage: v.optional(v.union(v.string(), v.null())), // Added errorMessage field
        caption: v.optional(v.object({  // Made caption styling information optional
            name: v.string(),
            style: v.string()
        }))
    }).index("by_uid", ["uid"])
});


