import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// 获取所有项目
export const listProjects = query({
  handler: async (ctx) => {
    const projects = await ctx.db.query("projects").collect();
    return projects.sort((a, b) => b.updatedAt - a.updatedAt);
  },
});

// 获取单个项目
export const getProject = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// 按阶段获取项目
export const getProjectsByStage = query({
  args: { stage: v.string() },
  handler: async (ctx, args) => {
    const projects = await ctx.db
      .query("projects")
      .withIndex("by_stage", (q) => q.eq("stage", args.stage as any))
      .collect();
    return projects.sort((a, b) => b.updatedAt - a.updatedAt);
  },
});

// 创建项目
export const createProject = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    stage: v.union(
      v.literal("idea"),
      v.literal("script"),
      v.literal("production"),
      v.literal("post-production"),
      v.literal("review"),
      v.literal("published")
    ),
    content: v.optional(v.string()),
    assignedTo: v.union(v.literal("斌哥"), v.literal("约书亚")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("projects", {
      ...args,
      images: [],
      createdAt: now,
      updatedAt: now,
    });
  },
});

// 更新项目
export const updateProject = mutation({
  args: {
    id: v.id("projects"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    stage: v.optional(
      v.union(
        v.literal("idea"),
        v.literal("script"),
        v.literal("production"),
        v.literal("post-production"),
        v.literal("review"),
        v.literal("published")
      )
    ),
    content: v.optional(v.string()),
    assignedTo: v.optional(v.union(v.literal("斌哥"), v.literal("约书亚"))),
    priority: v.optional(v.union(v.literal("low"), v.literal("medium"), v.literal("high"))),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    const current = await ctx.db.get(id);
    if (!current) {
      throw new Error("Project not found");
    }

    // 如果阶段变为published，记录发布时间
    const finalUpdates: any = { ...updates, updatedAt: Date.now() };
    if (updates.stage === "published" && !current.publishedAt) {
      finalUpdates.publishedAt = Date.now();
    }

    return await ctx.db.patch(id, finalUpdates);
  },
});

// 删除项目
export const deleteProject = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// 添加图片
export const addImage = mutation({
  args: {
    id: v.id("projects"),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new Error("Project not found");
    }

    const images = project.images || [];
    await ctx.db.patch(args.id, {
      images: [...images, args.imageUrl],
      updatedAt: Date.now(),
    });
  },
});

// 删除图片
export const removeImage = mutation({
  args: {
    id: v.id("projects"),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new Error("Project not found");
    }

    const images = (project.images || []).filter((img) => img !== args.imageUrl);
    await ctx.db.patch(args.id, {
      images,
      updatedAt: Date.now(),
    });
  },
});
