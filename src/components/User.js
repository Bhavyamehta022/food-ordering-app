import React from "react";
class User extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        const {name} = this.props;
        return (
            <div>
                <h1>{name}</h1>
            </div>
        )
    }
}
export default User;