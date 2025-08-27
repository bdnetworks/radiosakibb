export default {
    name: 'schedule',
    title: 'Schedule',
    type: 'document',
    fields: [
        {
            name: 'day',
            title: 'Day',
            type: 'string',
            options: {
                list: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
            }
        },
        {
            name: 'time',
            title: 'Time Slot',
            type: 'string',
            description: 'e.g., 08:00 - 10:00pm'
        },
        {
            name: 'show',
            title: 'Show Name',
            type: 'string'
        },
        {
            name: 'hosts',
            title: 'Hosts',
            type: 'array',
            of: [{type: 'string'}]
        },
        {
            name: 'image',
            title: 'Show Image',
            type: 'image',
            options: { hotspot: true }
        },
        {
            name: 'hint',
            title: 'Image Hint',
            type: 'string'
        },
        {
            name: 'icon',
            title: 'Icon',
            type: 'string',
            options: {
                list: ['Waves', 'Mic', 'Music', 'Coffee', 'Moon']
            }
        },
        {
            name: 'avatars',
            title: 'Host Avatars',
            type: 'array',
            of: [{ type: 'image' }]
        }
    ]
}
