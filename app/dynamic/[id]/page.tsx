'use client'
import { use } from 'react';

export default function Dynamic({params}: {params:Promise<{id:string}>}){

    const getparams:any = use(params)

    return(
        <div>
            <h1>Dynamic Page number: {getparams.id}</h1>
        </div>
    )
}

//  the function shown above is kinda cheating by typescript standards.
//  apparently params needs to be of type Promise because its empty initially, 
//  but the browser still needs to know that it exists, therefore we make a promise to fill it later
//
//
//??Promises are generated server-side (maybe i think only in Next/React, idk i couldnt get a straight answer)??
//  because of this, we need to include "use client" at the top
//
//
//  also importantly, "params" is not some arbitrary value name
//  i dont know how exaclty, but Next.js somehow defines some API stuff internally which calls our function and passed in the proper arguements
// 
//
//  the code below within /* */ has the correct type
//
/*

'use client'
import { use } from 'react';

export default function Dynamic({params}: {params:Promise<{id:string}>}){

const getparams:any = use(params)

return(
        <div>  
            <h1>Dynamic Page number: {getparams.id}</h1>
        </div>
    )
}

*/
//
//  I was confused by the syntax of the type at first, but its rather similar to json objects
//
//  this --> {params}:   {params:Promise<{id:string}>}
//   
//  is equal to this -->  params:Promise {
//                          id: string
//                        }