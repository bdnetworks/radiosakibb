export default {
    name: 'post',
    title: 'Post',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {
          source: 'title',
          maxLength: 96,
        },
      },
      {
        name: 'author',
        title: 'Author',
        type: 'string',
      },
      {
        name: 'image',
        title: 'Image',
        type: 'image',
        options: {
          hotspot: true,
        },
      },
      {
        name: 'imageHint',
        title: 'Image Hint',
        description: 'A short hint for AI image generation or search (e.g., "radio microphone").',
        type: 'string',
      },
      {
          name: 'tags',
          title: 'Tags',
          type: 'array',
          of: [{type: 'string'}],
          options: {
            layout: 'tags',
          },
      },
      {
        name: 'date',
        title: 'Date',
        type: 'datetime',
      },
      {
          name: 'excerpt',
          title: 'Excerpt',
          type: 'text',
      },
      {
        name: 'content',
        title: 'Content',
        type: 'array',
        of: [{type: 'block'}],
      },
    ],
  }
  