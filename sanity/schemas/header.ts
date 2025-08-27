export default {
    name: 'header',
    title: 'Header',
    type: 'document',
    fields: [
        {
            name: 'id',
            title: 'ID',
            type: 'string',
            readOnly: true,
            initialValue: 'main-header'
        },
        {
            name: 'logo',
            title: 'Logo',
            type: 'object',
            fields: [
                { name: 'src', title: 'Image URL', type: 'url' },
                { name: 'alt', title: 'Alt Text', type: 'string' },
                { name: 'href', title: 'Link Href', type: 'string', initialValue: '/' }
            ]
        },
        {
            name: 'navLinks',
            title: 'Navigation Links',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    { name: 'name', title: 'Link Name', type: 'string' },
                    { name: 'href', title: 'Link Href', type: 'string' },
                    { 
                        name: 'icon', 
                        title: 'Icon', 
                        type: 'string',
                        options: {
                            list: ['Home', 'Info', 'Music', 'Mic', 'Shield']
                        }
                    }
                ]
            }]
        },
        {
            name: 'sponsorButton',
            title: 'Sponsor Button',
            type: 'object',
            fields: [
                { name: 'text', title: 'Button Text', type: 'string' },
                { name: 'href', title: 'Button Link', type: 'string' }
            ]
        }
    ]
}
