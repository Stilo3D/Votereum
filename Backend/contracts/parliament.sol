// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract SessionData {
    enum Statuses {
        NotInitiated,
        Active,
        Suspended,
        Closed,
        Undefined
    }

    struct EnvoyData {
        string fullname;
        uint256 id;
    }

    struct ListOption {
        string name;
        uint256 id;
        uint256 votesNumber;
        EnvoyData[] voters;
    }

    struct SequentialVoting {
        uint256 id;
        string name;
        Statuses status;
        uint256 totalVotesNumber;
        EnvoyData[] pro;
        EnvoyData[] against;
        EnvoyData[] abstain;
    }

    struct ListVoting {
        uint256 id;
        string name;
        Statuses status;
        uint256 totalVotesNumber;
        uint256 optionsToChoose;
        ListOption[] results;
    }

    struct Session {
        uint256 id;
        Statuses status;
        SequentialVoting[] sequentialVotings;
        ListVoting[] listVotings;
    }

    address private owner;
    uint256 indexOfCurrentVoting = 0;
    Session[] sessions;

    constructor() {
        owner = msg.sender;
    }

    modifier requireOwner() {
        require(msg.sender == owner, "Not permitted to call func");
        _;
    }

    function validVotingType(string memory votingType)
        internal
        pure
        returns (bool)
    {
        if (
            stringEqual(votingType, "list") ||
            stringEqual(votingType, "sequential")
        ) return true;
        return false;
    }

    function returnStringFromEnum(Statuses data)
        internal
        pure
        returns (string memory)
    {
        if (data == Statuses.Active) return "active";
        else if (data == Statuses.Closed) return "closed";
        else if (data == Statuses.NotInitiated) return "notInitiated";
        else if (data == Statuses.Suspended) return "suspended";
        else if (data == Statuses.Undefined) return "undefined";

        revert();
    }

    function stringEqual(string memory a, string memory b)
        internal
        pure
        returns (bool)
    {
        if (keccak256(bytes(a)) == keccak256(bytes(b))) return true;
        return false;
    }

    function checkSessionExists(uint256 sessionId)
        internal
        view
        returns (bool)
    {
        for (uint256 i = 0; i < sessions.length; i++)
            if (sessions[i].id == sessionId) return true;
        return false;
    }

    function findSessionIndex(uint256 sessionId)
        internal
        view
        returns (uint256)
    {
        for (uint256 i = 0; i < sessions.length; i++)
            if (sessions[i].id == sessionId) return i;
        return 0;
    }

    function getEnumStatusFromString(string memory status)
        internal
        pure
        returns (Statuses)
    {
        if (stringEqual(status, "notInitiated")) return Statuses.NotInitiated;
        else if (stringEqual(status, "active")) return Statuses.Active;
        else if (stringEqual(status, "suspended")) return Statuses.Suspended;
        else if (stringEqual(status, "closed")) return Statuses.Closed;

        revert("Invalid Status");
    }

    function checkIfVotingExists(
        uint256 sessionId,
        uint256 votingId,
        string memory votingType
    ) internal view returns (bool) {
        require(checkSessionExists(sessionId), "Session with ID not exists");
        require(validVotingType(votingType));

        uint256 indexOfSession = findSessionIndex(sessionId);

        if (stringEqual(votingType, "sequential")) {
            for (
                uint256 i = 0;
                i < sessions[indexOfSession].sequentialVotings.length;
                i++
            )
                if (
                    sessions[indexOfSession].sequentialVotings[i].id == votingId
                ) return true;
        } else if (stringEqual(votingType, "list")) {
            for (
                uint256 i = 0;
                i < sessions[indexOfSession].listVotings.length;
                i++
            )
                if (sessions[indexOfSession].listVotings[i].id == votingId)
                    return true;
        }

        return false;
    }

    function checkIfSessionIsClosed(uint256 sessionId)
        internal
        view
        returns (bool)
    {
        require(checkSessionExists(sessionId), "Session not exists");

        uint256 indexOfSession = findSessionIndex(sessionId);
        if (sessions[indexOfSession].status == Statuses.Closed) return true;
        return false;
    }

    function checkIfVotingIsClosed(
        uint256 sessionId,
        uint256 votingId,
        string memory votingType
    ) internal view returns (bool) {
        require(checkIfVotingExists(sessionId, votingId, votingType));
        require(validVotingType(votingType));

        uint256 indexOfSession = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(
            sessionId,
            votingId,
            votingType
        );

        if (stringEqual(votingType, "sequential")) {
            if (
                sessions[indexOfSession]
                    .sequentialVotings[indexOfVoting]
                    .status == Statuses.Closed
            ) return true;
        } else if (stringEqual(votingType, "list"))
            if (
                sessions[indexOfSession].listVotings[indexOfVoting].status ==
                Statuses.Closed
            ) return true;

        return false;
    }

    function findVotingIndex(
        uint256 sessionId,
        uint256 votingId,
        string memory votingType
    ) internal view returns (uint256) {
        require(
            checkIfVotingExists(sessionId, votingId, votingType),
            "Voting with provided ID not exists"
        );
        require(validVotingType(votingType));

        uint256 indexOfSession = findSessionIndex(sessionId);

        if (stringEqual(votingType, "sequential")) {
            for (
                uint256 i = 0;
                i < sessions[indexOfSession].sequentialVotings.length;
                i++
            )
                if (
                    sessions[indexOfSession].sequentialVotings[i].id == votingId
                ) return i;
        } else if (stringEqual(votingType, "list")) {
            for (
                uint256 i = 0;
                i < sessions[indexOfSession].listVotings.length;
                i++
            )
                if (sessions[indexOfSession].listVotings[i].id == votingId)
                    return i;
        }
        return 0;
    }

    function checkIfEnvoyVoted(EnvoyData[] memory envoysList, uint256 id)
        internal
        pure
        returns (bool)
    {
        for (uint256 i = 0; i < envoysList.length; i++)
            if (envoysList[i].id == id) return true;
        return false;
    }

    function addSession(uint256 sessionId) external requireOwner {
        require(!checkSessionExists(sessionId), "Session ID exists");

        sessions.push();
        Session storage newSession = sessions[sessions.length - 1];
        newSession.id = sessionId;
        newSession.status = Statuses.NotInitiated;
    }

    function changeSessionStatus(uint256 sessionId, string memory newStatus)
        external
        requireOwner
    {
        require(!checkIfSessionIsClosed(sessionId), "Session closed");

        uint256 index = findSessionIndex(sessionId);
        sessions[index].status = getEnumStatusFromString(newStatus);
    }

    function changeVotingStatus(
        uint256 sessionId,
        uint256 votingId,
        string memory newStatus,
        string memory votingType
    ) external requireOwner {
        require(
            !checkIfVotingIsClosed(sessionId, votingId, votingType),
            "Voting is closed"
        );
        require(validVotingType(votingType), "Type invalid");

        uint256 indexOfSession = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(
            sessionId,
            votingId,
            votingType
        );
        if (stringEqual(votingType, "sequential")) {
            sessions[indexOfSession]
                .sequentialVotings[indexOfVoting]
                .status = getEnumStatusFromString(newStatus);
            return;
        } else if (stringEqual(votingType, "list")) {
            sessions[indexOfSession]
                .listVotings[indexOfVoting]
                .status = getEnumStatusFromString(newStatus);
            return;
        }

        revert();
    }

    function getSessionStatus(uint256 sessionId)
        external
        view
        requireOwner
        returns (string memory)
    {
        require(checkSessionExists(sessionId), "Session ID doesnt exist!");
        uint256 index = findSessionIndex(sessionId);

        return returnStringFromEnum(sessions[index].status);
    }

    function addVoting(
        uint256 sessionId,
        uint256 votingId,
        string memory votingName,
        string memory votingType
    ) external requireOwner {
        require(
            checkSessionExists(sessionId) &&
                !checkIfVotingExists(sessionId, votingId, votingType),
            "Session ID doesnt exist or voting ID is created!"
        );
        require(validVotingType(votingType), "Invalid type");

        uint256 index = findSessionIndex(sessionId);

        if (stringEqual(votingType, "sequential")) {
            sessions[index].sequentialVotings.push();
            uint256 votingIndex = sessions[index].sequentialVotings.length - 1;
            SequentialVoting storage voting = sessions[index].sequentialVotings[
                votingIndex
            ];
            voting.id = votingId;
            voting.status = Statuses.NotInitiated;
            voting.name = votingName;
        } else if (stringEqual(votingType, "list")) {
            sessions[index].listVotings.push();
            uint256 votingIndex = sessions[index].listVotings.length - 1;
            ListVoting storage voting = sessions[index].listVotings[
                votingIndex
            ];
            voting.id = votingId;
            voting.status = Statuses.NotInitiated;
            voting.name = votingName;
        }
    }

    function getVotingStatus(
        uint256 sessionId,
        uint256 votingId,
        string memory votingType
    ) external view requireOwner returns (string memory) {
        require(
            checkIfVotingExists(sessionId, votingId, votingType),
            "Voting ID doesnt exist!"
        );
        require(
            validVotingType(votingType),
            "Provided type of voting is invalid"
        );

        uint256 indexOfSession = findSessionIndex(sessionId);
        uint256 indexOfVoting;

        if (stringEqual(votingType, "sequential")) {
            indexOfVoting = findVotingIndex(sessionId, votingId, "sequential");
            return
                returnStringFromEnum(
                    sessions[indexOfSession]
                        .sequentialVotings[indexOfVoting]
                        .status
                );
        } else if (stringEqual(votingType, "list")) {
            indexOfVoting = findVotingIndex(sessionId, votingId, "list");
            return
                returnStringFromEnum(
                    sessions[indexOfSession].listVotings[indexOfVoting].status
                );
        }
        return returnStringFromEnum(Statuses.Undefined);
    }

    function changeVotingName(
        uint256 sessionId,
        uint256 votingId,
        string memory newVotingName,
        string memory votingType
    ) external requireOwner {
        require(
            checkIfVotingExists(sessionId, votingId, votingType),
            "Voting with provided ID doesnt exist!"
        );
        require(
            validVotingType(votingType),
            "Provided type of voting is invalid"
        );

        uint256 indexOfSession = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(
            sessionId,
            votingId,
            votingType
        );

        if (stringEqual(votingType, "sequential"))
            sessions[indexOfSession]
                .sequentialVotings[indexOfVoting]
                .name = newVotingName;
        else if (stringEqual(votingType, "list"))
            sessions[indexOfSession]
                .listVotings[indexOfVoting]
                .name = newVotingName;
    }

    function addOptionsToListVoting(
        uint256 sessionId,
        uint256 votingId,
        string[] memory votingOptions,
        uint256 optionsNumberToChoose
    ) external requireOwner {
        require(
            votingOptions.length > 0 &&
                !checkIfVotingIsClosed(sessionId, votingId, "list"),
            "Voting doesnt exist/options array empty/voting status invalid!"
        );

        uint256 index = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(sessionId, votingId, "list");

        sessions[index]
            .listVotings[indexOfVoting]
            .optionsToChoose = optionsNumberToChoose;
        for (uint256 i = 0; i < votingOptions.length; i++) {
            ListOption[] storage refResults = sessions[index]
                .listVotings[indexOfVoting]
                .results;
            refResults.push();
            refResults[i].name = votingOptions[i];
            refResults[i].id = i;
        }
    }

    function getOptionsFromListVoting(uint256 sessionId, uint256 votingId)
        external
        view
        requireOwner
        returns (
            uint256[] memory,
            string[] memory,
            uint256
        )
    {
        require(
            checkIfVotingExists(sessionId, votingId, "list"),
            "Voting ID doesnt exist!"
        );

        uint256 index = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(sessionId, votingId, "list");
        ListOption[] storage refResults = sessions[index]
            .listVotings[indexOfVoting]
            .results;
        uint256[] memory optionIds = new uint256[](refResults.length);
        string[] memory optionNames = new string[](refResults.length);
        for (uint256 i = 0; i < refResults.length; i++) {
            optionIds[i] = refResults[i].id;
            optionNames[i] = refResults[i].name;
        }

        return (
            optionIds,
            optionNames,
            sessions[index].listVotings[indexOfVoting].optionsToChoose
        );
    }

    function getResultsFromListVoting(uint256 sessionId, uint256 votingId)
        external
        view
        requireOwner
        returns (ListOption[] memory)
    {
        require(
            checkIfVotingExists(sessionId, votingId, "list"),
            "Voting ID doesnt exist!"
        );

        uint256 index = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(sessionId, votingId, "list");
        ListVoting storage votingRef = sessions[index].listVotings[
            indexOfVoting
        ];

        return (votingRef.results);
    }

    function getResultsFromSequentialVoting(uint256 sessionId, uint256 votingId)
        external
        view
        requireOwner
        returns (
            EnvoyData[] memory,
            EnvoyData[] memory,
            EnvoyData[] memory
        )
    {
        require(
            checkIfVotingExists(sessionId, votingId, "sequential"),
            "Voting ID doesnt exist!"
        );

        uint256 index = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(
            sessionId,
            votingId,
            "sequential"
        );
        SequentialVoting storage votingRef = sessions[index].sequentialVotings[
            indexOfVoting
        ];

        return (votingRef.against, votingRef.abstain, votingRef.pro);
    }

    function voteInSequentialVoting(
        uint256 sessionId,
        uint256 votingId,
        int256 vote,
        uint256 envoyId,
        string memory envoyName
    ) external requireOwner {
        require(
            !checkIfVotingIsClosed(sessionId, votingId, "sequential"),
            "Voting not exists or closed!"
        );

        EnvoyData memory voter = EnvoyData(envoyName, envoyId);
        uint256 index = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(
            sessionId,
            votingId,
            "sequential"
        );
        SequentialVoting storage votingRef = sessions[index].sequentialVotings[
            indexOfVoting
        ];

        require(!checkIfEnvoyVoted(votingRef.pro, envoyId));
        require(!checkIfEnvoyVoted(votingRef.against, envoyId));
        require(!checkIfEnvoyVoted(votingRef.abstain, envoyId));
        if (vote == -1) {
            votingRef.against.push(voter);
            return;
        } else if (vote == 1) {
            votingRef.pro.push(voter);
            return;
        } else if (vote == 0) {
            votingRef.abstain.push(voter);
            return;
        }
        revert();
    }

    function getSessionsData() external view returns (Session[] memory) {
        return (sessions);
    }

    function voteInListVoting(
        uint256 sessionId,
        uint256 votingId,
        uint256[] memory optionIds,
        uint256 envoyId,
        string memory envoyName
    ) external requireOwner {
        require(
            !checkIfVotingIsClosed(sessionId, votingId, "list"),
            "Voting not exists!"
        );

        bool voted = false;
        EnvoyData memory voter = EnvoyData(envoyName, envoyId);
        uint256 index = findSessionIndex(sessionId);
        uint256 indexOfVoting = findVotingIndex(sessionId, votingId, "list");
        ListVoting storage votingRef = sessions[index].listVotings[
            indexOfVoting
        ];

        for (uint256 i = 0; i < votingRef.results.length; i++) {
            require(!checkIfEnvoyVoted(votingRef.results[i].voters, envoyId));
        }
        for (uint256 v = 0; v < optionIds.length; v++)
            for (uint256 i = 0; i < votingRef.results.length; i++)
                if (votingRef.results[i].id == optionIds[v]) {
                    votingRef.results[i].voters.push(voter);
                    votingRef.results[i].votesNumber++;
                    voted = true;
                }

        if (!voted) revert();
    }

    // function getSessionsVotingIds(uint256 sessionId)
    //     external
    //     view
    //     returns (uint256[] memory, uint256[] memory)
    // {
    //     uint256 index = findSessionIndex(sessionId);

    //     uint256[] memory a = new uint256[](sessions[index].listVotings.length);
    //     uint256[] memory b = new uint256[](
    //         sessions[index].sequentialVotings.length
    //     );

    //     for (uint256 i = 0; i < sessions[index].listVotings.length; i++) {
    //         a[i] = sessions[index].listVotings[i].id;
    //     }
    //     for (uint256 i = 0; i < sessions[index].sequentialVotings.length; i++) {
    //         b[i] = sessions[index].sequentialVotings[i].id;
    //     }

    //     return (a, b);
    // }
}

//Address of newest contract - 0x0678d21075283b691367B1232e9dF43eA77F9AB2
