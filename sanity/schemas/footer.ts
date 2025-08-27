export default {
    name: 'footer',
    title: 'Footer',
    type: 'document',
    fields: [
        {
            name: 'id',
            title: 'ID',
            type: 'string',
            readOnly: true,
            initialValue: 'main-footer'
        },
        {
            name: 'copyright',
            title: 'Copyright Text',
            type: 'string'
        },
        {
            name: 'poweredBy',
            title: 'Powered By Link',
            type: 'object',
            fields: [
                { name: 'text', title: 'Text', type: 'string' },
                { name: 'href', title: 'Link Href', type: 'url' }
            ]
        }
    ]
}
