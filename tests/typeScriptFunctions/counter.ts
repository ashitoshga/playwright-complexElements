
type User = {
  name: string;
  Age: number;
  id: number;
};

const user: User[] = [
  { name: 'John', Age: 20, id: 1 },
  { name: 'Adam', Age: 22, id: 2 },
  { name: 'John', Age: 30, id: 3 },
  { name: 'Mary', Age: 40, id: 4 },
  { name: 'Adam', Age: 10, id: 5 },
];

function findConcurrentName(user: User[]): { [key: string]: number } {
  // Write a logic here
  const nameCount: { [key: string]: number } = {};
  for (let i = 0; i < user.length; i++) {
    const name = user[i].name;
    console.log(name);
    nameCount[name] = (nameCount[name] || 0) + 1;
    console.log(nameCount[name]);
  }
  console.log(nameCount);
  return nameCount;
}
console.log(findConcurrentName(user));