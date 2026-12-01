const fs=require('fs'),path=require('path');
const ts=require(require.resolve('typescript',{paths:[path.resolve(__dirname,'../..'),process.env.OPUS_DEPENDENCY_ROOT||'/workspace/opuszimbabwe']}));
const root=path.resolve(__dirname,'../..');
const files=['components/admin/AdminDashboard.tsx','components/admin/HeroDesignEditor.tsx'];
const inventory={sourceCommit:'4b5da79',basis:'Repository source, not an authenticated live-admin walkthrough.',sections:[],heroControls:[],saveBoundaries:[]};
for(const file of files){
 const text=fs.readFileSync(path.join(root,file),'utf8'),sf=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const loc=n=>({file,line:sf.getLineAndCharacterOfPosition(n.getStart(sf)).line+1});
 function visit(n){
  if(file.endsWith('AdminDashboard.tsx')&&ts.isVariableDeclaration(n)&&n.name.getText(sf)==='navGroups'){
   const collect=x=>{if(ts.isObjectLiteralExpression(x)){
    const p={};for(const z of x.properties)if(ts.isPropertyAssignment(z)&&ts.isStringLiteral(z.initializer))p[z.name.getText(sf)]=z.initializer.text;
    if(p.id&&p.label)inventory.sections.push({...p,...loc(x)});
   }ts.forEachChild(x,collect)};collect(n.initializer);
  }
  if(file.endsWith('AdminDashboard.tsx')&&ts.isCallExpression(n)&&n.expression.getText(sf)==='saveSettings'){
   inventory.saveBoundaries.push({...loc(n),keys:ts.isArrayLiteralExpression(n.arguments[0])?n.arguments[0].elements.map(x=>x.text):[],label:ts.isStringLiteral(n.arguments[1])?n.arguments[1].text:null});
  }
  if(file.endsWith('HeroDesignEditor.tsx')){
   if(ts.isCallExpression(n)&&['range','select','color'].includes(n.expression.getText(sf))&&ts.isStringLiteral(n.arguments[0])&&ts.isStringLiteral(n.arguments[1]))inventory.heroControls.push({kind:n.expression.getText(sf),key:n.arguments[0].text,label:n.arguments[1].text,...loc(n)});
   if(ts.isJsxSelfClosingElement(n)||ts.isJsxOpeningElement(n)){
    const tag=n.tagName.getText(sf);if(['Text','Toggle','ValueSlider'].includes(tag)){
     const label=n.attributes.properties.find(x=>ts.isJsxAttribute(x)&&x.name.getText(sf)==='label');
     if(label&&label.initializer&&ts.isStringLiteral(label.initializer))inventory.heroControls.push({kind:tag,label:label.initializer.text,...loc(n)});
    }
   }
  }
  ts.forEachChild(n,visit);
 }visit(sf);
}
fs.writeFileSync(path.join(__dirname,'inventory.json'),JSON.stringify(inventory,null,2));
console.log(JSON.stringify({sections:inventory.sections.length,heroControls:inventory.heroControls.length,saveBoundaries:inventory.saveBoundaries.length}));
