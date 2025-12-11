const votersList = [{
    id: 1,
    code: "KTM",
    name: "Hari",
    contact: "9841234567",
    age: 18,
    hasVoted: null,
},
{
    id: 2,
    code: "KTM",
    name: "Sambhu",
    contact: "9842345678",
    age: 20,
    hasVoted: null,
},
{
    id: 3,
    code: "BKT",
    name: "Ramesh",
    contact: "9843456789",
    age: 21,
    hasVoted: null,
},
];
const getVotersEhoHasntVoted = (city) => {
    const doesVoterListHavethisCity = !!votersList.find((voter) => voter.code === city);
    let result = [];
    if (doesVoterListHavethisCity) {
        {
            const votersOfCity = votersList
                .filter((voter) => voter.code === city)
                .map((voter) => {
                    if (voter.age > 18 && voter.hasVoted === null) {
                        return {
                            name: voter.name,
                            phoneNumber: voter.contact,
                        };
                    }
                });
                result = votersOfCity.filter((voter)=> voter );
        }
        return result;
    }
};
console.log(getVotersEhoHasntVoted("KTM"));
const getVotersListWhoDontHaveCard =(city)=>{
    const result=[];
    const votersOfInputsCity = votersList
   .filter((voter) => voter.code === city)
    .map((voter) => {
        if(voter.hasVoterCard) {
            return voter.name;
        }
    });
    return result;
};

getVotersListWhoDontHaveCard("KTM");