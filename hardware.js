// The rail, hinge and dial datums are shared by the assembly and the court.
export const isRest=id=>['RestT','PadT','StrapT'].includes(id);
export const titanClamp=id=>['CarrierT','TitanJaw','TitanPads','TitanBolts','TitanNuts'].includes(id);
export function installed(id,host,lock){
  if(isRest(id))return false;
  const titan=host==='T';
  if(titanClamp(id)||id.startsWith('Titan')){if(!titan)return false}
  if(titan&&/^(CarrierP|Frame|RootNut)/.test(id))return false;
  if(/^(Titan)?Frame$/.test(id)||['Lock','Liner'].includes(id))return lock==='pin';
  if(/^(Titan)?Frame_M4$/.test(id)||['Knob','IndexInsert','IndexBolt'].includes(id))return lock==='screw';
  return true;
}
