import { useState } from "react"

export const Counter=()=>{
    let [count,setCount]=useState(0)
    return (
        <>
        <center>
            <div className="border-3 border-danger">
                <h1 className="text-danger ">Play number Name</h1>
        <button className="btn btn-primary m-3" onClick={()=>setCount(count-1)}><span></span>➖</button>
        <span className="fs-4">{count}</span>
        <button className="btn btn-success m-3" onClick={()=>setCount(count+1)}><span className=" text-light">➕</span></button><br />
        <button className="btn btn-warning m-3" onClick={()=>setCount(0)}><span className=" text-light">Reset</span></button>
        </div>
        </center>
        </>
        
    )
}