import{j as s}from"./index-D_5-egu4.js";import{b as p}from"./charts-WMmhYr-7.js";import{F as d}from"./index-BX3WgW4T.js";function N({value:r,onChange:a,max:o=5,readonly:t=!1,size:i=32,label:c="Bintang"}){const[n,l]=p.useState(null),m=n??r;return s.jsxs("div",{className:"space-y-2",children:[s.jsxs("label",{className:"block text-sm font-medium",children:[c,": ",s.jsx("span",{className:"font-semibold",children:r})]}),s.jsx("div",{className:"flex items-center gap-1",children:Array.from({length:o},(f,u)=>{const e=u+1,x=e<=m;return s.jsx(d,{size:i,className:`
                transition-all duration-150 cursor-pointer
                ${x?"text-yellow-400 drop-shadow-md":"text-gray-600"}
                ${!t&&"hover:scale-110"}
              `,onClick:()=>!t&&(a==null?void 0:a(e)),onMouseEnter:()=>!t&&l(e),onMouseLeave:()=>!t&&l(null)},e)})})]})}export{N as S};
