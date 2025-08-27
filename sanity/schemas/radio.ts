export default {
    name: 'radio',
    title: 'Radio Settings',
    type: 'document',
    fields: [
        {
            name: 'id',
            title: 'ID',
            type: 'string',
            readOnly: true,
            initialValue: 'main-radio'
        },
        {
            name: 'streamUrl',
            title: 'Stream URL',
            type: 'url'
        }
    ]
}
