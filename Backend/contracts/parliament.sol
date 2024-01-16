// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract SessionData {
    enum Statuses {
        NotInitiated,
        Active,
        Suspended,
        Closed
    }

    struct EnvoyData {
        string fullname;
        uint256 id;
    }

    struct ListOption {
        string name;
        uint256 id;
        uint256 votesNumber;
    }

    struct SequentialVoting {
        uint256 id;
        Statuses status;
        uint256 totalVotesNumber;
        EnvoyData[] pro;
        EnvoyData[] against;
        EnvoyData[] abstain;
    }

    struct ListVoting {
        uint256 id;
        Statuses status;
        uint256 totalVotesNumber;
        ListOption[] results;
    }

    struct Session {
        uint256 id;
        Statuses status;
        SequentialVoting[] sequentialVotings;
        ListVoting[] onListVotings;
    }

    address private owner;
    uint256 indexOfCurrentVoting = 0;
    Session[] sessions;

    constructor() {
        owner = msg.sender;
    }

    modifier requireOwner() {
        require(msg.sender == owner, "Not permitted to call a method");
        _;
    }

    function addSession(uint256 sessionId) external requireOwner {
         sessions.push();
        Session storage newSession = sessions[sessions.length-1];
        newSession.id = sessionId;
        newSession.status = Statuses.NotInitiated;  
    }
    
    // modifier requireVotingWithStatus(string memory status) {
    //     if (votings.length == 0)
    //         //if there is no votings created
    //         _;
    //     else
    //         require(
    //             keccak256(bytes(votings[indexOfActiveVoting].status)) ==
    //                 keccak256(bytes(status)),
    //             string(abi.encodePacked("No voting with status: ", status))
    //         );
    //     _;
    // }


    // function addCandidates(string[] memory candidatesList)
    //     external
    //     requireOwner
    //     requireVotingWithStatus("draft")
    //     returns (string memory)
    // {
    //     require(candidatesAdded == false, "Candidates have been already added");

    //     for (uint256 i = 0; i < candidatesList.length; i++) {
    //         Candidate memory newCandidate;
    //         newCandidate.id = votings[indexOfActiveVoting].candidates.length; // Assign a unique ID
    //         newCandidate.fullname = candidatesList[i];
    //         newCandidate.votes = 0; // Initialize vote count to 0

    //         // Add the new candidate to the candidates array
    //         votings[indexOfActiveVoting].candidates.push(newCandidate);
    //     }

    //     candidatesAdded = true;
    //     return "The candidates were added successfully";
    // }

    // function vote(uint256 idOfCandidate, uint256 voterId)
    //     external
    //     requireOwner
    //     requireVotingWithStatus("active")
    // {
    //     require(
    //         idOfCandidate < votings[indexOfActiveVoting].candidates.length,
    //         "Candidate with provided ID does not exist"
    //     );
    //     //check if voter doesnt exist in array
    //     bool userVoted = false;
    //     for (
    //         uint256 i = 0;
    //         i < votings[indexOfActiveVoting].voterIds.length;
    //         i++
    //     )
    //         if (votings[indexOfActiveVoting].voterIds[i] == voterId)
    //             userVoted = true;
    //     require(!userVoted, "User already voted in the voting");

    //     for (
    //         uint256 i = 0;
    //         i < votings[indexOfActiveVoting].candidates.length;
    //         i++
    //     )
    //         if (
    //             votings[indexOfActiveVoting].candidates[i].id == idOfCandidate
    //         ) {
    //             votings[indexOfActiveVoting].candidates[i].votes += 1;
    //             votings[indexOfActiveVoting].voterIds.push(voterId);
    //             break;
    //         }
    // }

    // function openVoting()
    //     external
    //     requireOwner
    //     requireVotingWithStatus("draft")
    //     returns (string memory)
    // {
    //     votingActive = true;
    //     candidatesAdded = false;
    //     votings[indexOfActiveVoting].status = "active";
    //     return "The voting was successfully activated";
    // }

    // function closeVoting() external requireOwner returns (string memory) {
    //     require(
    //         keccak256(bytes(votings[indexOfActiveVoting].status)) ==
    //             keccak256("draft") ||
    //             keccak256(bytes(votings[indexOfActiveVoting].status)) ==
    //             keccak256("active"),
    //         "No active or draft votings to close"
    //     );
    //     votingActive = false;
    //     candidatesAdded = false;
    //     votings[indexOfActiveVoting].status = "closed";
    //     return "The voting was successfully closed";
    // }

    // function getAllResults(uint256 idOfVoting)
    //     external
    //     view
    //     requireOwner
    //     returns (
    //         uint256[] memory,
    //         string[] memory,
    //         uint256[] memory
    //     )
    // {
    //     require(
    //         idOfVoting < votings.length,
    //         "No active or draft votings with the specified ID"
    //     );

    //     uint256 candidatesNumber = votings[idOfVoting].candidates.length;
    //     uint256[] memory candidatesId = new uint256[](candidatesNumber);
    //     string[] memory candidatesNames = new string[](candidatesNumber);
    //     uint256[] memory votes = new uint256[](candidatesNumber);

    //     for (uint256 i = 0; i < candidatesNumber; i++) {
    //         candidatesId[i] = votings[idOfVoting].candidates[i].id;
    //         candidatesNames[i] = votings[idOfVoting].candidates[i].fullname;
    //         votes[i] = votings[idOfVoting].candidates[i].votes;
    //     }
    //     return (candidatesId, candidatesNames, votes);
    // }

    // function getLatestVotingId() external view requireOwner returns (uint256) {
    //     return votings[indexOfActiveVoting].id;
    // }

    // function anyVotingActive() external view requireOwner returns (bool) {
    //     return votingActive;
    // }

    // function clearState() external requireOwner {
    //     indexOfActiveVoting = 0;
    //     votingActive = false;
    //     candidatesAdded = false;

    //     delete votings;
    // }
}
