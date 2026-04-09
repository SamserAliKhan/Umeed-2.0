// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

contract Election {

    address public admin;

    struct Candidate {
        string name;
        uint voteCount;
    }

    mapping(uint => Candidate) public candidates;
    uint public candidateCount;

    mapping(bytes32 => bool) public registeredVoters;
    mapping(bytes32 => bool) public hasVoted;

    bool public votingClosed = false;

    // EVENTS
    event CandidateAdded(string name);
    event VoterRegistered(bytes32 aadhaarHash);
    event VoteCast(bytes32 aadhaarHash, uint candidateId);
    event VotingClosed();

    constructor() {
        admin = msg.sender;
    }

    // -------- ADMIN FUNCTIONS --------

    function addCandidate(string memory _name) public {
        require(msg.sender == admin, "Only admin");

        candidates[candidateCount] = Candidate(_name, 0);
        candidateCount++;

        emit CandidateAdded(_name);
    }

    function registerVoter(bytes32 _aadhaarHash) public {
        require(msg.sender == admin, "Only admin");
        require(!registeredVoters[_aadhaarHash], "Already registered");

        registeredVoters[_aadhaarHash] = true;

        emit VoterRegistered(_aadhaarHash);
    }

    function closeVoting() public {
        require(msg.sender == admin, "Only admin");

        votingClosed = true;

        emit VotingClosed();
    }

    // -------- VOTING FUNCTIONS --------

    function castVote(bytes32 _aadhaarHash, uint _candidateId) public {
        require(!votingClosed, "Voting is closed");
        require(registeredVoters[_aadhaarHash], "Not registered");
        require(!hasVoted[_aadhaarHash], "Already voted");
        require(_candidateId < candidateCount, "Invalid candidate");

        candidates[_candidateId].voteCount++;
        hasVoted[_aadhaarHash] = true;

        emit VoteCast(_aadhaarHash, _candidateId);
    }

    // -------- VIEW FUNCTIONS --------

    function getVoteCount(uint _candidateId) public view returns (uint) {
        require(_candidateId < candidateCount, "Invalid candidate");

        return candidates[_candidateId].voteCount;
    }

    function getCandidate(uint _id) public view returns (string memory, uint) {
        return (candidates[_id].name, candidates[_id].voteCount);
    }
}