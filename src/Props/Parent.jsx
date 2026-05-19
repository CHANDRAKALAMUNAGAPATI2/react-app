import {Child} from './Child'
import {products} from '../Utilities/Data'
export const Parent=()=>{
    
    let a=products.map((item,index)=>{
        return  <Child key={index} image={item.image} title={item.title} description={item.description} price={item.price} />


    })
    return (
        <>
        <center>
        {a}
        </center>
        </>
    )
}