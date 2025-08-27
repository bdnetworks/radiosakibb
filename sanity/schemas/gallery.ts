export default {
    name: 'gallery',
    title: 'Gallery',
    type: 'document',
    fields: [
        {
            name: 'id',
            title: 'ID',
            type: 'string',
            readOnly: true,
            initialValue: 'main-gallery'
        },
        {
            name: 'title',
            title: 'Title',
            type: 'string'
        },
        {
            name: 'galleryImages',
            title: 'Gallery Images',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    { name: 'src', title: 'Image', type: 'image', options: { hotspot: true } },
                    { name: 'alt', title: 'Alt Text', type: 'string' },
                    { name: 'hint', title: 'Image Hint', type: 'string' }
                ]
            }]
        }
    ]
}
