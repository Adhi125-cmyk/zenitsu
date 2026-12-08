export function Section({eyebrow,title,children}:{eyebrow?:string,title:string,children:React.ReactNode}){
 return <section style={{padding:'34px 0'}}><div style={{marginBottom:20}}>{eyebrow&&<div className="eyebrow">{eyebrow}</div>}<h2 style={{fontSize:28,margin:'8px 0',letterSpacing:'-.03em'}}>{title}</h2></div>{children}</section>
}
