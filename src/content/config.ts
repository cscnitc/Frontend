import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
    type: 'content',
    // Type-check frontmatter using a schema
    schema: z.object({
        title: z.string(),
        description: z.string(),
        // Transform string to Date object
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: z.string().optional(),
        tags: z.array(z.string()).default([]),
        author: z.string().default('Anonymous'),
    }),
});

const team = defineCollection({
    type: 'content',
    schema: z.object({
        name: z.string(),
        role: z.string(),
        avatar: z.string().optional(),
        social: z.object({
            github: z.string().optional(),
            twitter: z.string().optional(),
            website: z.string().optional(),
        }).optional(),
    })
});

const events = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        date: z.coerce.date(),
        location: z.string(),
        status: z.enum(['upcoming', 'past', 'cancelled']).default('upcoming'),
    })
});

export const collections = { blog, team, events };
