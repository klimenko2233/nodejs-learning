const users = [
    {id: 1, name: 'John', email: 'john@example.com'},
    {id: 2, name: 'Alice', email: 'alice@example.com'},
    {id: 3, name: 'Jane', email: 'jane@example.com'}
];

function findUserById(id) {
    return users.find(user => user.id === parseInt(id));
}

function getAllUsers() { return [...users]; }

module.exports = {findUserById, getAllUsers};
