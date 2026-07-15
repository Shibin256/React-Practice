function Student({obj}){
    return(
        <>
        {
            obj.map((data,index)=>{
                return <div key={index}>
                    <h2>name:{data.name}</h2>
                    <p>age:{data.age}</p>
                    <p>email:{data.email}</p>
                </div>
            })
        }
        </>
    )
}

export default Student