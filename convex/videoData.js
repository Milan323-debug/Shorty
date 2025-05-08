import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Define valid status values
const VIDEO_STATUS = {
    PENDING: "pending",
    PROCESSING: "processing",
    GENERATING_CAPTIONS: "generating_captions",
    COMPLETED: "completed",
    ERROR: "error"
};

export const CreateVideoData = mutation({
    args: {
        title: v.string(),
        topic: v.string(),
        script: v.string(),
        videoStyle: v.string(),
        voice: v.string(),
        uid: v.id("users"),
        createdBy: v.string(),
        credits: v.number(),
        captionJson: v.string(), // Accept initial captionJson
        caption: v.optional(v.object({  // Make caption optional
            name: v.string(),
            style: v.string()
        }))
    },
    handler: async ({ db }, args) => {
        try {
            if (args.credits < 1) {
                throw new Error("Insufficient credits to create video");
            }

            await db.patch(args.uid, {
                credits: args.credits - 1
            });

            const videoData = {
                title: args.title,
                topic: args.topic,
                script: args.script,
                videoStyle: args.videoStyle,
                voice: args.voice,
                uid: args.uid,
                createdBy: args.createdBy,
                status: VIDEO_STATUS.COMPLETED, // Start as completed
                errorMessage: null,
                audioUrl: null,
                captionJson: args.captionJson || "[]",
                downloadUrl: null
            };

            // Only add caption if it exists
            if (args.caption) {
                videoData.caption = args.caption;
            }

            const result = await db.insert("videoData", videoData);
            return result;
        } catch (error) {
            console.error("Error in CreateVideoData:", error);
            throw new Error(`Failed to create video data: ${error.message}`);
        }
    }
});

export const UpdateVideoRecord = mutation({
    args: {
        recordId: v.id("videoData"),
        audioUrl: v.optional(v.union(v.string(), v.null())),
        images: v.optional(v.union(v.string(), v.null())),
        captionJson: v.optional(v.union(v.string(), v.null())),
        downloadUrl: v.optional(v.union(v.string(), v.null())),
        status: v.optional(v.string()),
        errorMessage: v.optional(v.union(v.string(), v.null())),
        caption: v.optional(v.object({
            name: v.string(),
            style: v.string()
        }))
    },
    handler: async ({ db }, args) => {
        const updates = {};
        
        // Only include fields that are provided and ensure they're in the correct format
        if (args.audioUrl !== undefined) updates.audioUrl = args.audioUrl;
        
        // Handle captionJson - ensure it's always a string or null
        if (args.captionJson !== undefined) {
            if (args.captionJson === null) {
                updates.captionJson = null;
            } else if (typeof args.captionJson === 'string') {
                updates.captionJson = args.captionJson;
            } else if (Array.isArray(args.captionJson)) {
                updates.captionJson = JSON.stringify(args.captionJson);
            } else {
                throw new Error('captionJson must be a string, null, or an array');
            }
        }
        
        // Handle images - allow null values
        if (args.images !== undefined) {
            updates.images = args.images;
        }

        if (args.downloadUrl !== undefined) {
            updates.downloadUrl = args.downloadUrl;
        }

        // Handle status update if provided
        if (args.status !== undefined) {
            if (!Object.values(VIDEO_STATUS).includes(args.status)) {
                throw new Error(`Invalid status: ${args.status}`);
            }
            updates.status = args.status;
        }

        if (args.errorMessage !== undefined) {
            updates.errorMessage = args.errorMessage;
        }

        // Handle caption styling object if provided
        if (args.caption !== undefined) {
            updates.caption = args.caption;
        }

        const result = await db.patch(args.recordId, updates);
        return result;
    }
});

export const GetUserVideos = query({
    args: { uid: v.id("users") },
    handler: async (ctx, args) => {
        const videos = await ctx.db.query("videoData")
            .filter(q => q.eq(q.field("uid"), args.uid))
            .order("desc")
            .collect();
        return videos;        
    }
});

export const GetAllVideoById = query({
    args: { id: v.id("videoData") },
    handler: async (ctx, args) => {
        const result = await ctx.db.get(args.id);
        return result;
    }
});

export const getAllPublicVideos = query(async (ctx) => {
    const videos = await ctx.db.query("videoData")
        .filter(q => q.eq(q.field("status"), VIDEO_STATUS.COMPLETED))
        .order("desc")
        .collect();
    return videos;
});