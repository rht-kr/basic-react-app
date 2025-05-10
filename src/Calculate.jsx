
function Calculate (){
  let fName = 'Rohit';
  let lName = 'kumar';

    return(
        <>
        <p>2+2={2+2}</p>
        <p>4-4={4-4}</p>
        <p>8*2={8*2}</p>
        <p>8/2={8/2}</p>
        <p>8%2={8%2}</p>
        <p>Hi {fName +" "+ lName}</p>
        <p>Hi {fName.toLocaleUpperCase()+" "+lName.toLocaleUpperCase()}</p>
        <p>Hi {fName.toLocaleLowerCase()+" "+ lName.toLocaleLowerCase()}</p>
        </>
    );
}

export default Calculate;