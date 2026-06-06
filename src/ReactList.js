import React from 'react';

function ReactList() {
    const fruits = ["Apple", "Banana", "Cherry","Orange","Pineapple"];
    const users =[
        {id:1 , name:"Geeks" , age: 30},
        {id:2 , name:"for" , age: 25},
        {id:3 , name:"Geeks" , age: 20},
    ];
    
        return(
            
           
                <ul>
                {users.map((user) => (
                   user.age > 25 ?  (
                    <li key={user.id}>{user.name} is Senier user</li>
                   ) : (
                    <li key={user.id}>{user.name} is Juiner user</li>
                   )
                    
                ))}
                </ul>

                    
        );
    };
   

export default ReactList;