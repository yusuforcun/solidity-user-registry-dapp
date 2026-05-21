// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.8.2 <0.9.0;


contract Storage {

    struct User{
        string name ;
        uint256 age ;
        bool isRegistered;
    }

    mapping (address => User) public users ;


   
    function registerUser(string memory nameUser , uint ageUser)public {
        require(ageUser > 0 ,"age should be > 0") ;
        
        users[msg.sender]= User(nameUser,ageUser,true);
    }

    function getUser(address _address) view public returns(string memory name , uint age , bool isRegistered){
        User memory currentUser = users[_address];
        return (currentUser.name , currentUser.age , currentUser.isRegistered);
    }

    
}