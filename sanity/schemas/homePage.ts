export default {
    name: 'homePage',
    title: 'Home Page',
    type: 'document',
    fields: [
        {
            name: 'id',
            title: 'ID',
            type: 'string',
            readOnly: true,
            initialValue: 'main-home'
        },
        {
            name: 'aboutSection',
            title: 'About Section',
            type: 'object',
            fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'description1', title: 'Description 1', type: 'text' },
                { name: 'description2', title: 'Description 2', type: 'text' },
                { 
                    name: 'button', 
                    title: 'Button', 
                    type: 'object',
                    fields: [
                        { name: 'text', title: 'Text', type: 'string' },
                        { name: 'href', title: 'Link Href', type: 'string' }
                    ]
                },
                { 
                    name: 'image', 
                    title: 'Image', 
                    type: 'object',
                    fields: [
                        { name: 'src', title: 'Image URL', type: 'image', options: { hotspot: true } },
                        { name: 'alt', title: 'Alt Text', type: 'string' },
                        { name: 'hint', title: 'Image Hint', type: 'string' }
                    ]
                }
            ]
        }
    ]
}
