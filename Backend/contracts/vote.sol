// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract PresidentialVoting {
    struct Voting {
        uint256 id;
        string status;
        string[] candidates;
        mapping ( string => uint256) candidateVotes;
    }

    address private owner;
    Voting[] private votings;
    uint256 idOfActiveVoting;
    bool votingActive = false;
    bool candidatesAdded = false;

    constructor() {
        owner = msg.sender;
    }

    modifier requireOwner(){
        require(msg.sender == owner, "Not permitted to call a method");
        _;
    }   

    modifier requireActiveVoting(){
            require(votingActive, "No active voting created");
            _;
        }  

    function addVoting(uint256 id) requireOwner external {
        require(votingActive == false, "There is an active voting created");

        idOfActiveVoting = votings.length;
        votings.push();
        Voting storage newVoting = votings[idOfActiveVoting];
        newVoting.id = id;
        newVoting.status = "active";  
        votingActive = true;
    }

    function addCandidates(string[] memory candidatesList) requireOwner requireActiveVoting external returns(string memory){
        require(candidatesAdded == false,"Candidates have been already added");

        for (uint256 i = 0; i < candidatesList.length; i++) {
                    votings[idOfActiveVoting].candidateVotes[candidatesList[i]] = 0;
                    votings[idOfActiveVoting].candidates.push(candidatesList[i]);
        }
        candidatesAdded = !candidatesAdded;
        return "The candidates were added successfully";

    }

    function vote(string memory name) requireOwner requireActiveVoting external returns(string memory){
        votings[idOfActiveVoting].candidateVotes[name] +=1;
        return "The vote was made successfully";
    }

    function closeVoting() requireOwner requireActiveVoting external returns(string memory){
        votingActive = !votingActive;
        candidatesAdded = !candidatesAdded;
        return "The active voting was successfully closed";
    }

    // function getCandidateVotes(string memory name) view requireOwner public returns(uint256){
    //     return votings[idOfActiveVoting].candidateVotes[name];
    // }
    
    function getAllResults() view requireOwner requireActiveVoting external returns(string[] memory, uint256[] memory){
        uint256 candidatesNumber = votings[idOfActiveVoting].candidates.length;        
        string[] memory candidatesNames = new string[](candidatesNumber);
        uint256[] memory votes = new uint256[](candidatesNumber);
        
        for (uint256 i = 0; i < candidatesNumber; i++) {
                    candidatesNames[i] = votings[idOfActiveVoting].candidates[i];
                    votes[i] = votings[idOfActiveVoting].candidateVotes[candidatesNames[i]];
        }
        return (candidatesNames, votes);
    }

 }