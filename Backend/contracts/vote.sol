// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;


contract fundApp {
    uint256 public voteCount = 0;
    address public Admin;

    constructor() {
        Admin = msg.sender;
    }

    modifier requireAdmin(){
        require(msg.sender == Admin, "Not permitted to call a method");
        _;
    }   

    function doTransaction() requireAdmin public {
        voteCount +=1 ;
    }

    function showCount() public view returns(uint256) {
        return voteCount ;
    }
}
