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
    uint256 indexOfActiveVoting = 0;
    bool votingActive = false;
    bool candidatesAdded = false;

    constructor() {
        owner = msg.sender;
    }

    modifier requireOwner(){
        require(msg.sender == owner, "Not permitted to call a method");
        _;
    }   

    modifier requireVotingWithStatus(string memory status){
            if(votings.length == 0)     //if there is no votings created
                _;
            else require(keccak256(bytes(votings[indexOfActiveVoting].status)) == keccak256(bytes(status)), 
                string(abi.encodePacked("No voting with status: ", status)));
                _;
        } 

    function addVoting() requireOwner requireVotingWithStatus("closed") external {
        require(votingActive == false, "There is an active voting created");

        indexOfActiveVoting = votings.length;
        votings.push();
        Voting storage newVoting = votings[indexOfActiveVoting];
        newVoting.id = indexOfActiveVoting;
        newVoting.status = "draft";  
    }

    function addCandidates(string[] memory candidatesList) requireOwner requireVotingWithStatus("draft") external returns(string memory){
        require(candidatesAdded == false,"Candidates have been already added");

        for (uint256 i = 0; i < candidatesList.length; i++) {
                    votings[indexOfActiveVoting].candidateVotes[candidatesList[i]] = 0;
                    votings[indexOfActiveVoting].candidates.push(candidatesList[i]);
        }
        candidatesAdded = !candidatesAdded;
        return "The candidates were added successfully";

    }

    function vote(string memory name) requireOwner requireVotingWithStatus("active") external returns(string memory){
        votings[indexOfActiveVoting].candidateVotes[name] +=1;
        return "The vote was made successfully";
    }

    function openVoting() requireOwner requireVotingWithStatus("draft") external returns(string memory){
        votingActive = true;
        candidatesAdded = false;
        votings[indexOfActiveVoting].status = "active";
        return "The voting was successfully activated";
    }

    function closeVoting() requireOwner external returns(string memory){
        require(keccak256(bytes(votings[indexOfActiveVoting].status)) == keccak256("draft") || 
        keccak256(bytes(votings[indexOfActiveVoting].status)) == keccak256("active"), "No active or draft votings to close");
        votingActive = false;
        candidatesAdded = false;
        votings[indexOfActiveVoting].status = "closed";
        return "The voting was successfully closed";
    }

    // function getCandidateVotes(string memory name) view requireOwner public returns(uint256){
    //     return votings[indexOfActiveVoting].candidateVotes[name];
    // }
    
    function getAllResults() view requireOwner external returns(string[] memory, uint256[] memory){
        uint256 candidatesNumber = votings[indexOfActiveVoting].candidates.length;        
        string[] memory candidatesNames = new string[](candidatesNumber);
        uint256[] memory votes = new uint256[](candidatesNumber);
        
        for (uint256 i = 0; i < candidatesNumber; i++) {
                    candidatesNames[i] = votings[indexOfActiveVoting].candidates[i];
                    votes[i] = votings[indexOfActiveVoting].candidateVotes[candidatesNames[i]];
        }
        return (candidatesNames, votes);
    }

    function getLatestVotingId() view requireOwner  external returns(uint256) {
        return votings[indexOfActiveVoting].id;
    }
    function clearState() external requireOwner {
        // Reset state variables to their initial values
        indexOfActiveVoting = 0;
        votingActive = false;
        candidatesAdded = false;
        
        // Clear the votings array
        delete votings;
}
 }