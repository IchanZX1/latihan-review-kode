function fmt(n){if(n==undefined)return "Rp0";if(isNaN(n))return "Rp0";var neg=n<0;var v=Math.abs(n);var r=Math.round(v);var s=String(r);var out="";while(s.length>3){out="."+s.slice(-3)+out;s=s.slice(0,-3);}return (neg?"-Rp":"Rp")+s+out;}
module.exports = { fmt: fmt };
