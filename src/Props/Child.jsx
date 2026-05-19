export const Child=({image,title,description,price})=>{
    return(
        <>
        <div className='card m-2 p-2 border-3 border-success w-25 d-inline-block'>
            <img src={image} alt="" height={200} width={250}/>
            <h2>{title}</h2>
            <p>{description}</p>
            <mark>{price}</mark>
        </div>
        </>
    )
}