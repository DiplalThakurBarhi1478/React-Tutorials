interface obj {
    id : number;
    name : string;
    address: string;
    image: string;
};

const Obj : obj = {
    id : 1,
    name : 'Diplal',
    address : 'Dhanusha',
    image: "./assets/diplal.png"
};  

const usingJson = () => {
  return (
    <>
        <h1>My Details : </h1>
        <p>{Obj.id}</p>
        <p>{Obj.name}</p>
        <p>{Obj.address}</p>
        <img src={Obj.image} alt = "Diplal Photo" style = {{width: 20, height: 20}}/>
    </>
  )
}

export default usingJson