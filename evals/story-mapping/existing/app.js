let books = [{id:1,title:"The City",status:"available"},{id:2,title:"River",status:"available"}];
let loans = [];
function borrow(id, member, today) {
  const b=books.find(b=>b.id===id);
  if(!b || b.status !== "available") return {error:"Unavailable"};
  if(loans.filter(l=>l.member===member && !l.returnedOn).length>=1) return {error:"Loan limit reached"};
  b.status="borrowed"; loans.push({id,member,due:today+14,returnedOn:null}); return {ok:true};
}
function returnBook(id, member, today) {
  const loan=loans.find(l=>l.id===id && l.member===member && !l.returnedOn);
  if(!loan) return {error:"No active loan"};
  loan.returnedOn=today; books.find(b=>b.id===id).status="available"; return {ok:true,late:today>loan.due};
}
function renew(id, member, today) {
  const loan=loans.find(l=>l.id===id && l.member===member && !l.returnedOn);
  if (!loan || today>loan.due) return {error:"Cannot renew"};
  loan.due+=14; return {ok:true};
}
