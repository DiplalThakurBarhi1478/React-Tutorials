interface Products{
    name: string;
    id: number;
};


const products : Products[] = [
    {name:'Diplal', id: 1},
    {name : 'Aman', id : 2},
    {name : 'Rahul', id : 3}
]

const list = () => {

    const listItems = products.map(student  => 
            <li key = {student.id}>{student.name}</li>
        );
  return (
    <>
        <h1>They are my Friends.</h1>
        <ul>{listItems}</ul>
    </>
  )
}

export default list