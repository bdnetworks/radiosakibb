export default {
    name: 'teamMember',
    title: 'Team Member',
    type: 'document',
    fields: [
        {
            name: 'order',
            title: 'Order',
            type: 'number',
        },
        {
            name: 'name',
            title: 'Name',
            type: 'string'
        },
        {
            name: 'role',
            title: 'Role',
            type: 'string'
        },
        {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: { hotspot: true }
        },
        {
            name: 'hint',
            title: 'Image Hint',
            type: 'string'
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
