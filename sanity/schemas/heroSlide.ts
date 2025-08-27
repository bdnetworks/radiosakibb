export default {
    name: 'heroSlide',
    title: 'Hero Slide',
    type: 'document',
    fields: [
        {
            name: 'order',
            title: 'Order',
            type: 'number',
        },
        {
            name: 'image',
            title: 'Background Image',
            type: 'image',
            options: { hotspot: true }
        },
        {
            name: 'hint',
            title: 'Image Hint',
            type: 'string'
        },
        {
            name: 'titleLine1',
            title: 'Title Line 1',
            type: 'string'
        },
        {
            name: 'titleLine2',
            title: 'Title Line 2',
            type: 'string'
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text'
        },
        {
            name: 'buttonText',
            title: 'Button Text',
            type: 'string'
        },
        {
            name: 'buttonLink',
            title: 'Button Link',
            type: 'url'
        }
    ],
    orderings: [
        {
          title: 'Order, Asc',
          name: 'orderAsc',
          by: [
            {field: 'order', direction: 'asc'}
          ]
        }
    ]
}
