{
/* ---------- 1-bit patterns ---------- */
const DEFS = `<defs>
<pattern id="wave" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/></pattern>
<pattern id="sea" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/></pattern>
<pattern id="d25" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><rect width="1" height="1" fill="#000"/><rect x="2" y="2" width="1" height="1" fill="#000"/></pattern>
<pattern id="d50" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#fff"/><rect width="1" height="1" fill="#000"/><rect x="1" y="1" width="1" height="1" fill="#000"/></pattern>
<pattern id="d75" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#000"/><rect width="1" height="1" fill="#fff"/></pattern>
<pattern id="blk" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/></pattern>
<pattern id="dense" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#000"/><rect x="1" y="1" width="1" height="1" fill="#fff"/><rect x="4" y="3" width="1" height="2" fill="#fff"/></pattern>
<pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><line x1="0" y1="0" x2="0" y2="6" stroke="#000" stroke-width="1.1"/></pattern>
<pattern id="field" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><line x1="0" y1="4" x2="8" y2="4" stroke="#000" stroke-width=".6"/></pattern>
<pattern id="marsh" width="18" height="12" patternUnits="userSpaceOnUse"><rect width="18" height="12" fill="#fff"/><g stroke="#000" stroke-width=".8" fill="none"><path d="M2 9h8M4 9l-1-4M6 9V4M8 9l1-4"/><path d="M11 3h5"/></g></pattern>
<pattern id="trees" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><circle cx="3" cy="3" r="2" fill="none" stroke="#000" stroke-width=".8"/><circle cx="8" cy="8" r="1.5" fill="#000"/></pattern>
<pattern id="mh" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="3" height="3" fill="#fff"/><line x1="0" y1="0" x2="0" y2="3" stroke="#000" stroke-width="1"/></pattern>
<pattern id="land" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#fff"/><rect x="2" y="2" width="1" height="1" fill="#000"/><rect x="6" y="7" width="1" height="1" fill="#000"/></pattern>
</defs>`;

/* roughen straight edges so coasts read as traced; shared edges get the same wiggle */
const hsh=(a,b)=>{const v=Math.sin(Math.round(a*7+b*13)*12.9898)*43758.5453;return v-Math.floor(v)-.5};
function rough(d,amp=4,step=12){
  const closed=/Z\s*$/.test(d), pts=d.replace(/[MLZ]/g,' ').trim().split(/\s+/).map(p=>p.split(',').map(Number));
  if(closed) pts.push(pts[0]); const out=[pts[0]];
  for(let i=1;i<pts.length;i++){
    const [x0,y0]=pts[i-1],[x1,y1]=pts[i],dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1;
    const frame=x0<=-100||x1<=-100||y0<=-100||y1<=-100||x0>=1400||x1>=1400||y0>=850||y1>=850||(x0===x1&&(x0<=0||x0>=900))||(y0===y1&&(y0<=0||y0>=700));
    const n=frame?1:Math.max(1,Math.round(L/step)), fwd=(x0<x1||(x0===x1&&y0<y1)), nx=-dy/L, ny=dx/L;
    for(let j=1;j<n;j++){const t=j/n, tt=fwd?t:1-t, [ax,ay]=fwd?[x0,y0]:[x1,y1];
      const o=hsh(ax+Math.abs(dx)*tt,ay+Math.abs(dy)*tt)*amp*2*(fwd?1:-1);
      out.push([+(x0+dx*t+nx*o).toFixed(1),+(y0+dy*t+ny*o).toFixed(1)])}
    out.push([x1,y1])}
  if(closed) out.pop();
  return 'M'+out.map(p=>p.join(',')).join(' L')+(closed?'Z':'');
}
/* engraved waterlines: concentric rings around land, drawn under it */
const rings=(d,ws=[22,14,7])=>ws.map((w,i)=>`<path d="${d}" fill="none" stroke="#000" stroke-width="${w+(i?1.2:1)}" stroke-linejoin="round" ${i?'':'stroke-dasharray="3 4"'}/><path d="${d}" fill="#fff" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/>`).join('');

/* ---------- city, traced from a street map of Venice (1906 x 1056, scaled 0.3) ---------- */
const C = {
 "north": "M330.3,56.4 L327.9,56.1 L324.6,62.1 L322.2,63.3 L318.9,62.1 L310.8,56.7 L309.6,53.7 L317.7,42.0 L317.7,40.8 L312.9,36.9 L302.7,32.1 L301.2,33.0 L300.6,35.1 L298.8,36.9 L294.6,37.2 L292.5,35.7 L291.3,33.3 L291.6,30.9 L293.4,28.5 L292.5,26.4 L281.4,22.5 L274.5,18.3 L271.2,17.7 L268.5,15.9 L249.0,9.0 L246.0,9.0 L234.0,15.3 L228.9,24.0 L227.4,25.2 L224.1,24.9 L221.7,21.9 L220.5,21.6 L214.2,22.8 L213.0,25.8 L210.6,27.0 L207.0,25.2 L190.2,26.4 L186.6,32.7 L186.0,37.2 L179.4,44.7 L174.9,47.4 L171.6,52.2 L170.7,56.1 L175.2,60.9 L175.2,62.7 L174.0,64.5 L172.2,65.1 L169.8,64.5 L168.3,60.9 L165.3,58.8 L161.4,59.1 L158.7,57.0 L157.2,57.9 L157.5,59.7 L158.7,60.6 L157.5,65.7 L159.1,76.3 L159.9,75.8 L168.3,87.2 L168.4,87.3 L169.7,89.3 L169.7,89.3 L171.5,92.1 L173.6,95.3 L175.9,98.7 L178.1,101.8 L180.1,104.4 L182.1,106.7 L184.0,109.0 L185.8,111.1 L187.5,112.7 L188.9,113.7 L189.9,114.2 L190.8,114.4 L191.7,114.4 L192.9,114.1 L194.2,113.5 L195.8,112.6 L197.3,111.5 L198.8,110.1 L200.4,108.0 L202.2,105.4 L204.2,102.6 L204.3,102.4 L206.4,99.7 L206.7,99.3 L208.9,96.9 L209.1,96.7 L211.3,94.6 L211.3,94.6 L213.5,92.5 L213.7,92.4 L216.0,90.4 L216.3,90.2 L218.8,88.4 L219.3,88.1 L222.2,86.5 L222.8,86.3 L226.3,84.9 L226.7,84.8 L231.0,83.6 L231.3,83.5 L236.2,82.6 L236.5,82.5 L241.8,81.7 L242.0,81.7 L247.4,81.1 L247.6,81.1 L252.9,80.8 L253.1,80.8 L257.9,80.7 L258.2,80.7 L262.5,80.8 L262.8,80.9 L267.0,81.2 L267.2,81.2 L271.2,81.8 L271.6,81.9 L275.5,82.7 L275.8,82.8 L279.6,83.9 L280.0,84.1 L283.7,85.5 L284.2,85.7 L287.8,87.6 L288.2,87.8 L291.8,90.0 L292.1,90.2 L295.6,92.8 L295.8,92.9 L299.2,95.6 L299.3,95.7 L302.7,98.5 L306.0,101.3 L309.6,104.1 L313.5,107.1 L313.6,107.1 L317.5,110.2 L317.7,110.4 L321.2,113.5 L321.6,113.9 L324.4,116.9 L324.7,117.3 L324.8,117.4 L333.0,90.0 L332.0,57.7Z",
 "castello": "M387.6,179.4 L396.3,180.6 L399.3,180.0 L413.4,184.2 L417.6,184.5 L419.7,189.0 L422.7,189.9 L424.8,192.6 L431.7,198.3 L440.4,204.1 L440.4,204.0 L440.4,203.8 L443.4,179.8 L444.3,169.5 L436.0,166.0 L436.0,140.0 L468.2,136.8 L467.8,132.0 L464.1,132.9 L456.9,131.1 L454.2,129.6 L452.7,130.2 L448.5,129.6 L447.0,130.5 L445.2,134.4 L442.2,134.7 L439.8,132.0 L440.1,127.2 L439.2,126.3 L434.7,124.5 L429.9,125.1 L421.2,124.5 L419.1,123.3 L417.9,120.6 L408.9,118.5 L403.2,114.3 L401.1,113.7 L383.4,98.4 L359.1,79.8 L357.3,77.1 L354.9,75.9 L351.3,75.6 L349.2,70.8 L345.9,69.3 L343.5,66.6 L332.0,57.7 L333.0,90.0 L324.8,117.4 L325.0,117.7 L326.6,120.6 L326.9,121.0 L327.1,121.5 L327.2,122.1 L327.7,124.7 L327.8,125.2 L327.8,125.8 L327.8,126.3 L327.5,128.8 L327.4,129.3 L327.3,129.7 L327.1,130.1 L326.1,132.4 L339.0,141.0 L369.0,144.0 L378.0,168.0 L377.8,180.1Z M470.4,222.9 L477.3,230.4 L483.3,239.1 L486.6,241.2 L487.5,244.5 L491.7,249.6 L493.5,250.8 L496.8,250.2 L500.4,250.8 L501.6,252.6 L501.3,257.1 L503.1,258.6 L503.7,261.6 L512.1,269.4 L514.8,270.3 L516.3,272.1 L522.6,276.0 L528.6,278.4 L534.6,279.9 L537.3,279.3 L541.5,280.8 L558.9,274.5 L560.1,273.3 L557.7,258.3 L555.6,254.7 L554.7,247.2 L556.2,245.1 L561.9,242.1 L562.8,240.0 L559.2,234.0 L557.1,232.5 L552.9,235.8 L550.2,236.7 L534.6,236.1 L530.7,234.3 L528.9,222.3 L527.4,219.0 L527.4,212.4 L526.5,210.6 L526.2,205.5 L524.7,200.4 L527.4,197.7 L532.5,198.3 L533.1,196.5 L530.4,193.2 L527.4,192.0 L523.2,192.0 L517.5,194.4 L515.1,193.2 L514.5,190.8 L517.5,185.7 L519.3,184.2 L519.6,174.0 L518.4,171.3 L515.7,169.2 L514.8,165.9 L510.3,163.5 L508.5,163.5 L506.7,168.0 L502.2,168.3 L498.9,170.7 L497.7,173.7 L496.2,174.9 L497.1,178.8 L495.9,180.6 L492.9,180.9 L490.8,178.5 L491.4,175.8 L492.9,174.6 L492.3,171.3 L493.2,168.9 L495.0,167.4 L498.3,162.0 L502.5,159.3 L502.2,156.9 L500.7,155.4 L495.3,153.3 L494.7,152.1 L495.3,149.7 L497.7,148.5 L501.0,149.4 L503.4,149.1 L506.4,146.1 L510.0,144.3 L512.4,141.0 L516.6,139.2 L523.2,133.5 L532.8,131.4 L534.0,128.4 L535.8,126.9 L535.8,125.7 L533.7,123.3 L533.7,114.6 L530.1,107.1 L526.8,102.6 L525.0,102.3 L516.0,104.1 L507.9,107.4 L500.7,111.9 L483.0,128.1 L471.0,131.2 L471.4,136.5 L476.0,136.0 L484.0,146.0 L482.0,168.0 L450.0,172.0 L447.4,170.9 L446.6,180.1 L446.6,180.2 L443.6,204.2 L443.6,204.4 L443.5,204.5 L443.5,204.7 L443.4,204.8 L443.3,204.9 L443.2,205.0 L443.1,205.2 L443.0,205.3 L442.9,205.4 L442.7,205.4 L442.6,205.5 L442.5,205.5 L456.9,215.1Z",
 "marco": "M358.2,182.7 L358.2,181.5 L356.7,180.6 L350.7,180.0 L349.5,178.2 L349.5,176.1 L351.3,174.0 L359.7,173.4 L361.5,174.0 L362.7,175.8 L362.7,178.2 L360.6,180.6 L360.6,181.8 L363.0,183.0 L375.6,180.3 L377.8,180.1 L378.0,168.0 L369.0,144.0 L339.0,141.0 L326.1,132.4 L326.1,132.6 L325.8,133.0 L325.6,133.5 L323.9,135.9 L323.5,136.4 L321.2,138.8 L320.9,139.1 L318.2,141.5 L317.9,141.8 L314.5,144.4 L314.1,144.6 L309.8,147.3 L309.6,147.4 L304.8,150.0 L304.7,150.1 L299.7,152.6 L299.6,152.6 L294.7,155.1 L290.1,157.3 L290.0,157.4 L285.7,159.3 L285.4,159.4 L281.1,161.2 L281.0,161.2 L276.7,162.8 L272.8,164.4 L269.4,165.9 L266.7,167.5 L264.4,169.2 L262.5,171.1 L260.9,172.9 L259.6,174.7 L258.7,176.5 L258.2,178.2 L257.9,179.8 L258.0,181.6 L258.3,183.5 L258.9,185.6 L259.7,187.7 L260.7,189.7 L261.9,191.7 L263.3,193.6 L264.8,195.5 L266.5,197.1 L268.4,198.5 L270.4,199.6 L272.9,200.5 L276.0,201.2 L279.5,201.7 L283.3,202.0 L287.2,202.2 L291.0,202.2 L294.8,202.1 L298.8,201.8 L302.8,201.3 L306.8,200.7 L310.6,200.0 L313.9,199.3 L316.7,198.5 L319.5,197.5 L322.0,196.4 L324.4,195.3 L326.4,194.4 L326.5,194.3 L328.0,193.6 L328.6,193.4 L340.6,189.8 L340.7,190.0 L341.4,189.3 L345.6,189.6 L354.3,186.3Z",
 "polo": "M253.1,167.3 L253.4,166.8 L255.4,164.6 L255.7,164.2 L258.0,162.1 L258.4,161.7 L261.1,159.7 L261.6,159.4 L264.8,157.5 L265.2,157.3 L268.9,155.6 L269.1,155.5 L273.2,153.9 L273.3,153.9 L277.5,152.2 L281.8,150.6 L285.9,148.7 L290.4,146.5 L290.4,146.5 L295.4,144.0 L300.3,141.5 L304.9,139.0 L308.9,136.6 L311.9,134.3 L314.3,132.1 L316.2,130.1 L317.4,128.3 L318.0,126.9 L318.2,125.9 L318.0,124.7 L316.9,123.0 L314.7,120.5 L311.4,117.7 L307.7,114.7 L303.7,111.7 L303.7,111.6 L300.0,108.8 L299.9,108.7 L296.6,105.9 L293.2,103.1 L289.9,100.5 L286.6,98.1 L283.3,96.0 L280.0,94.4 L276.7,93.1 L273.2,92.1 L269.7,91.3 L266.0,90.8 L262.1,90.4 L258.0,90.3 L253.4,90.4 L248.3,90.7 L246.0,91.0 L244.5,96.0 L231.0,126.0 L213.0,150.0 L210.0,156.0 L237.0,168.0 L252.6,168.0Z",
 "croce": "M126.3,126.6 L129.3,124.8 L134.4,125.7 L139.6,131.5 L144.0,132.0 L180.0,141.0 L210.0,156.0 L213.0,150.0 L231.0,126.0 L244.5,96.0 L246.0,91.0 L243.1,91.3 L238.0,92.0 L233.3,92.9 L229.5,94.0 L226.5,95.1 L224.1,96.4 L222.0,97.9 L220.0,99.6 L217.9,101.6 L215.8,103.6 L213.9,105.7 L212.0,108.1 L210.1,110.9 L210.1,110.9 L208.2,113.6 L208.0,113.9 L206.1,116.3 L205.7,116.8 L203.7,118.7 L203.2,119.1 L201.2,120.5 L200.8,120.8 L198.8,121.9 L198.3,122.2 L196.3,123.1 L195.9,123.2 L195.5,123.3 L193.5,123.8 L193.0,123.9 L192.6,123.9 L190.6,124.0 L190.0,124.0 L189.5,123.9 L187.5,123.5 L187.1,123.4 L186.7,123.3 L186.3,123.1 L184.3,122.2 L183.9,121.9 L183.5,121.7 L181.5,120.2 L181.1,119.8 L179.1,117.9 L178.8,117.6 L176.8,115.4 L176.7,115.3 L174.7,112.9 L174.7,112.9 L172.7,110.5 L172.6,110.3 L170.5,107.6 L170.3,107.4 L168.0,104.2 L168.0,104.1 L165.7,100.7 L165.6,100.6 L163.5,97.4 L163.5,97.4 L161.7,94.6 L161.0,93.6 L160.8,94.5 L162.6,99.3 L160.5,100.2 L158.1,99.0 L157.5,97.8 L158.1,93.9 L156.6,93.0 L152.1,97.2 L115.2,102.0 L100.3,126.7 L124.5,129.6Z",
 "dorso": "M88.8,184.5 L91.5,184.8 L102.0,168.3 L124.5,129.6 L100.3,126.7 L75.0,168.6 L71.4,169.8 L69.3,173.1 L69.3,175.5 L71.1,177.0 L76.2,176.7Z M140.1,132.0 L140.1,133.5 L138.0,136.8 L138.6,140.4 L105.6,194.7 L106.2,196.5 L112.2,200.1 L116.1,199.2 L117.9,199.8 L120.0,203.7 L133.5,211.5 L138.6,209.1 L159.9,208.2 L164.1,207.3 L179.1,208.8 L183.6,211.5 L187.2,210.6 L198.9,214.8 L203.4,213.0 L239.7,225.6 L241.5,225.6 L243.9,227.7 L249.3,228.6 L264.3,233.7 L266.4,233.7 L271.2,236.1 L287.7,239.7 L290.1,238.8 L293.4,239.4 L301.5,236.4 L308.7,231.9 L314.7,225.9 L315.3,221.4 L318.3,220.2 L320.1,216.9 L323.7,216.0 L327.3,213.3 L326.4,211.2 L319.2,210.3 L315.9,213.9 L310.2,214.5 L308.4,213.9 L307.5,211.8 L316.2,210.6 L324.3,207.6 L326.3,205.1 L326.0,205.2 L325.9,205.2 L323.1,206.4 L322.9,206.5 L319.8,207.6 L319.5,207.7 L316.3,208.6 L316.0,208.7 L312.5,209.4 L312.4,209.5 L308.5,210.2 L308.3,210.2 L304.2,210.8 L304.0,210.8 L299.8,211.3 L299.6,211.3 L295.4,211.7 L295.2,211.7 L291.1,211.8 L290.9,211.8 L287.0,211.8 L286.8,211.7 L282.8,211.6 L282.6,211.6 L278.6,211.2 L278.3,211.2 L274.5,210.6 L274.1,210.6 L270.6,209.8 L270.0,209.6 L266.9,208.5 L266.6,208.4 L266.2,208.2 L263.5,206.8 L263.2,206.6 L262.9,206.4 L260.5,204.6 L260.1,204.2 L258.0,202.2 L257.6,201.8 L255.8,199.6 L255.5,199.3 L253.9,197.0 L253.7,196.7 L252.4,194.5 L252.2,194.2 L251.0,191.8 L250.9,191.4 L249.9,188.9 L249.7,188.5 L249.0,185.9 L248.9,185.4 L248.4,182.8 L248.4,182.1 L248.3,179.5 L248.3,179.1 L248.4,178.7 L248.8,176.3 L248.8,175.8 L249.0,175.4 L249.8,173.1 L250.0,172.5 L251.2,170.1 L251.5,169.6 L252.6,168.0 L237.0,168.0 L210.0,156.0 L180.0,141.0 L144.0,132.0 L139.6,131.5Z",
 "outline": "M69.3,173.1 L69.3,175.5 L71.1,177.0 L76.2,176.7 L88.8,184.5 L91.5,184.8 L102.0,168.3 L126.3,126.6 L129.3,124.8 L134.4,125.7 L140.1,132.0 L140.1,133.5 L138.0,136.8 L138.6,140.4 L105.6,194.7 L106.2,196.5 L112.2,200.1 L116.1,199.2 L117.9,199.8 L120.0,203.7 L133.5,211.5 L138.6,209.1 L159.9,208.2 L164.1,207.3 L179.1,208.8 L183.6,211.5 L187.2,210.6 L198.9,214.8 L203.4,213.0 L239.7,225.6 L241.5,225.6 L243.9,227.7 L249.3,228.6 L264.3,233.7 L266.4,233.7 L271.2,236.1 L287.7,239.7 L290.1,238.8 L293.4,239.4 L301.5,236.4 L308.7,231.9 L314.7,225.9 L315.3,221.4 L318.3,220.2 L320.1,216.9 L323.7,216.0 L327.3,213.3 L326.4,211.2 L319.2,210.3 L315.9,213.9 L310.2,214.5 L308.4,213.9 L307.5,211.8 L316.2,210.6 L324.3,207.6 L327.3,203.7 L327.0,198.0 L331.2,196.5 L334.5,193.8 L339.0,191.7 L341.4,189.3 L345.6,189.6 L354.3,186.3 L358.2,182.7 L358.2,181.5 L356.7,180.6 L350.7,180.0 L349.5,178.2 L349.5,176.1 L351.3,174.0 L359.7,173.4 L361.5,174.0 L362.7,175.8 L362.7,178.2 L360.6,180.6 L360.6,181.8 L363.0,183.0 L375.6,180.3 L387.6,179.4 L396.3,180.6 L399.3,180.0 L413.4,184.2 L417.6,184.5 L419.7,189.0 L422.7,189.9 L424.8,192.6 L431.7,198.3 L456.9,215.1 L470.4,222.9 L477.3,230.4 L483.3,239.1 L486.6,241.2 L487.5,244.5 L491.7,249.6 L493.5,250.8 L496.8,250.2 L500.4,250.8 L501.6,252.6 L501.3,257.1 L503.1,258.6 L503.7,261.6 L512.1,269.4 L514.8,270.3 L516.3,272.1 L522.6,276.0 L528.6,278.4 L534.6,279.9 L537.3,279.3 L541.5,280.8 L558.9,274.5 L560.1,273.3 L557.7,258.3 L555.6,254.7 L554.7,247.2 L556.2,245.1 L561.9,242.1 L562.8,240.0 L559.2,234.0 L557.1,232.5 L552.9,235.8 L550.2,236.7 L534.6,236.1 L530.7,234.3 L528.9,222.3 L527.4,219.0 L527.4,212.4 L526.5,210.6 L526.2,205.5 L524.7,200.4 L527.4,197.7 L532.5,198.3 L533.1,196.5 L530.4,193.2 L527.4,192.0 L523.2,192.0 L517.5,194.4 L515.1,193.2 L514.5,190.8 L517.5,185.7 L519.3,184.2 L519.6,174.0 L518.4,171.3 L515.7,169.2 L514.8,165.9 L510.3,163.5 L508.5,163.5 L506.7,168.0 L502.2,168.3 L498.9,170.7 L497.7,173.7 L496.2,174.9 L497.1,178.8 L495.9,180.6 L492.9,180.9 L490.8,178.5 L491.4,175.8 L492.9,174.6 L492.3,171.3 L493.2,168.9 L495.0,167.4 L498.3,162.0 L502.5,159.3 L502.2,156.9 L500.7,155.4 L495.3,153.3 L494.7,152.1 L495.3,149.7 L497.7,148.5 L501.0,149.4 L503.4,149.1 L506.4,146.1 L510.0,144.3 L512.4,141.0 L516.6,139.2 L523.2,133.5 L532.8,131.4 L534.0,128.4 L535.8,126.9 L535.8,125.7 L533.7,123.3 L533.7,114.6 L530.1,107.1 L526.8,102.6 L525.0,102.3 L516.0,104.1 L507.9,107.4 L500.7,111.9 L483.0,128.1 L464.1,132.9 L456.9,131.1 L454.2,129.6 L452.7,130.2 L448.5,129.6 L447.0,130.5 L445.2,134.4 L442.2,134.7 L439.8,132.0 L440.1,127.2 L439.2,126.3 L434.7,124.5 L429.9,125.1 L421.2,124.5 L419.1,123.3 L417.9,120.6 L408.9,118.5 L403.2,114.3 L401.1,113.7 L383.4,98.4 L359.1,79.8 L357.3,77.1 L354.9,75.9 L351.3,75.6 L349.2,70.8 L345.9,69.3 L343.5,66.6 L330.3,56.4 L327.9,56.1 L324.6,62.1 L322.2,63.3 L318.9,62.1 L310.8,56.7 L309.6,53.7 L317.7,42.0 L317.7,40.8 L312.9,36.9 L302.7,32.1 L301.2,33.0 L300.6,35.1 L298.8,36.9 L294.6,37.2 L292.5,35.7 L291.3,33.3 L291.6,30.9 L293.4,28.5 L292.5,26.4 L281.4,22.5 L274.5,18.3 L271.2,17.7 L268.5,15.9 L249.0,9.0 L246.0,9.0 L234.0,15.3 L228.9,24.0 L227.4,25.2 L224.1,24.9 L221.7,21.9 L220.5,21.6 L214.2,22.8 L213.0,25.8 L210.6,27.0 L207.0,25.2 L190.2,26.4 L186.6,32.7 L186.0,37.2 L179.4,44.7 L174.9,47.4 L171.6,52.2 L170.7,56.1 L175.2,60.9 L175.2,62.7 L174.0,64.5 L172.2,65.1 L169.8,64.5 L168.3,60.9 L165.3,58.8 L161.4,59.1 L158.7,57.0 L157.2,57.9 L157.5,59.7 L158.7,60.6 L157.5,65.7 L160.2,83.4 L161.7,87.6 L163.5,89.4 L161.7,91.2 L160.8,94.5 L162.6,99.3 L160.5,100.2 L158.1,99.0 L157.5,97.8 L158.1,93.9 L156.6,93.0 L152.1,97.2 L115.2,102.0 L75.0,168.6 L71.4,169.8Z",
 "wards": "M127.2,244.8 L124.5,245.1 L106.2,253.8 L101.4,257.4 L100.5,260.7 L102.6,261.9 L106.5,261.6 L108.3,262.8 L109.5,265.5 L117.0,268.8 L119.4,268.8 L120.0,268.2 L119.7,264.9 L122.4,262.2 L122.4,260.7 L125.1,256.5 L125.1,254.7 L129.0,246.0Z M131.7,273.3 L133.8,276.3 L139.2,277.5 L142.5,276.6 L145.5,274.2 L150.0,274.2 L155.7,272.4 L157.5,270.9 L160.2,270.9 L166.5,268.8 L173.1,261.9 L176.4,261.0 L178.2,261.6 L179.4,263.4 L178.5,268.8 L180.6,270.6 L188.4,273.9 L190.2,276.3 L196.8,279.6 L204.6,285.0 L209.1,285.9 L210.6,287.7 L214.2,288.9 L219.3,292.5 L225.0,293.1 L236.1,291.6 L243.6,293.4 L246.0,291.9 L250.5,291.3 L254.7,293.7 L258.3,292.2 L259.8,292.5 L261.9,294.6 L267.3,295.5 L270.9,293.7 L272.7,294.3 L274.5,297.0 L278.7,298.2 L290.1,297.6 L294.0,296.4 L297.6,297.3 L300.6,297.0 L305.4,298.8 L329.4,297.9 L345.9,291.3 L361.2,276.6 L365.7,261.9 L367.8,246.0 L366.9,242.7 L364.5,242.1 L348.9,253.5 L342.9,255.9 L337.8,260.4 L333.9,261.0 L327.9,265.2 L323.7,266.4 L320.7,268.5 L313.8,269.7 L303.9,273.9 L271.5,269.4 L267.0,269.7 L264.6,267.3 L251.4,263.7 L249.0,260.7 L243.3,260.7 L225.0,254.7 L221.1,251.7 L208.2,244.5 L201.9,242.1 L200.4,240.6 L197.7,240.6 L190.8,238.5 L189.3,238.8 L187.8,241.2 L185.4,250.5 L182.4,257.1 L180.9,258.3 L178.5,258.3 L176.4,255.6 L176.4,253.2 L181.2,237.0 L179.7,236.1 L172.8,235.2 L169.5,236.1 L164.7,234.3 L155.7,233.4 L150.0,235.2 L146.1,235.5 L144.3,236.7 L142.8,242.1 L139.5,244.2 L136.2,253.2 L136.5,256.5 L134.1,259.2 L133.5,263.1 L129.3,272.1Z",
 "giorgio": "M374.1,225.3 L372.6,226.2 L369.9,231.6 L371.4,241.2 L377.7,252.6 L379.2,258.0 L383.4,267.3 L385.2,268.8 L393.3,266.7 L394.8,265.5 L398.1,252.9 L397.5,247.5 L400.2,244.5 L401.4,238.8 L399.9,236.7 L400.2,232.2 L393.9,228.9 L385.5,228.3 L382.2,224.7 L378.0,227.1Z",
 "michele": "M406.5,9.0 L405.0,9.9 L404.4,12.9 L402.3,14.4 L401.4,17.7 L397.8,20.1 L394.5,25.8 L390.3,27.9 L385.5,32.4 L383.1,35.7 L383.1,38.7 L381.9,41.7 L390.3,48.6 L398.4,57.0 L399.6,57.3 L405.9,54.9 L412.5,59.1 L415.5,56.7 L420.9,50.4 L421.5,48.6 L429.9,40.2 L436.8,31.8 L436.8,30.3 L433.5,27.6 L430.5,26.7 L428.4,23.1 L414.0,11.1Z",
 "head": "M138.3,89.7 L104.1,68.7 L99.6,68.1 L87.6,69.9 L80.1,82.2 L79.2,86.1 L77.1,87.6 L76.5,90.6 L74.1,92.7 L73.2,95.7 L71.1,97.8 L64.8,108.6 L59.1,120.0 L72.6,128.4 L75.6,129.0 L77.7,127.5 L95.4,96.9 L97.2,95.4 L99.0,91.2 L105.9,89.7 L114.0,93.9 L118.8,93.9 L136.8,91.8 L138.3,90.9Z",
 "islet": "M496.5,78.0 L494.7,76.8 L493.2,77.4 L486.9,88.2 L481.5,93.6 L477.3,96.3 L468.9,99.3 L465.0,99.6 L460.5,98.1 L458.7,98.7 L457.8,101.1 L462.0,108.6 L464.4,110.7 L467.1,111.3 L479.7,106.8 L487.8,101.1 L500.1,90.3 L500.1,88.2Z",
 "catwalk": "M329.4,297.9 L345.9,291.3 L361.2,276.6 L365.7,261.9 L367.8,246.0 L366.9,242.7 L364.5,242.1 L348.9,253.5 L342.9,255.9 L337.8,260.4 L333.9,261.0 L327.9,265.2 L323.7,266.4 L320.7,268.5 L313.8,269.7 L306.0,273.0 L306.0,298.8Z",
 "canal": "M164.4,90.0 L165.7,92.0 L167.5,94.7 L169.7,98.0 L172.0,101.4 L174.3,104.6 L176.4,107.4 L178.4,109.8 L180.4,112.2 L182.4,114.4 L184.4,116.3 L186.4,117.8 L188.4,118.8 L190.4,119.2 L192.4,119.1 L194.4,118.6 L196.4,117.8 L198.4,116.6 L200.4,115.2 L202.4,113.3 L204.3,110.9 L206.2,108.1 L208.1,105.3 L210.2,102.6 L212.4,100.2 L214.6,98.1 L216.8,96.0 L219.1,94.1 L221.6,92.3 L224.5,90.8 L228.0,89.4 L232.2,88.3 L237.2,87.3 L242.5,86.5 L247.9,85.9 L253.2,85.6 L258.0,85.5 L262.4,85.6 L266.6,86.0 L270.6,86.6 L274.4,87.4 L278.2,88.5 L282.0,90.0 L285.7,91.9 L289.3,94.1 L292.8,96.7 L296.2,99.4 L299.6,102.2 L303.0,105.0 L306.6,107.9 L310.6,110.9 L314.5,114.0 L318.1,117.1 L320.8,120.1 L322.5,123.0 L323.0,125.7 L322.7,128.2 L321.7,130.7 L319.9,133.1 L317.7,135.5 L315.0,138.0 L311.6,140.6 L307.3,143.2 L302.5,145.8 L297.5,148.3 L292.6,150.8 L288.0,153.0 L283.7,155.0 L279.3,156.7 L275.0,158.3 L270.9,159.9 L267.2,161.6 L264.0,163.5 L261.3,165.6 L259.0,167.7 L257.1,170.0 L255.5,172.3 L254.3,174.6 L253.5,177.0 L253.1,179.4 L253.2,182.0 L253.6,184.6 L254.3,187.2 L255.3,189.7 L256.5,192.0 L257.9,194.3 L259.4,196.6 L261.3,198.8 L263.4,200.8 L265.8,202.6 L268.5,204.0 L271.6,205.1 L275.2,205.9 L279.0,206.4 L283.0,206.8 L287.0,207.0 L291.0,207.0 L295.0,206.9 L299.2,206.6 L303.5,206.1 L307.6,205.4 L311.5,204.7 L315.0,204.0 L318.2,203.1 L321.2,202.0 L324.0,200.8 L326.4,199.7 L328.5,198.7 L330.0,198.0"
};
const LAND=['north','castello','marco','polo','croce','dorso'];

/* ---------- lagoon, traced from a map of the Venetian lagoon (900 x 800) ---------- */
const L = {
  main:rough("M-600,-600 L1500,-600 1500,10 900,30 840,50 760,80 680,120 620,150 560,190 500,250 440,300 380,350 320,390 270,410 240,440 200,452 150,440 120,432 60,442 0,452 -600,470Z",6,16),
  murano:rough("M560,450 L600,430 640,440 650,470 610,492 570,485Z",3,10),
  michele:rough("M536,506 L566,500 570,516 540,520Z",2,8),
  vignole:rough("M670,510 L705,500 720,530 690,545 672,532Z",3,10),
  lido:rough("M820,420 L850,410 832,560 760,1000 730,1000 800,560Z",4,14),
  sea:"M850,410 L1600,300 1600,1400 700,1400 760,1000 832,560Z",
  s1:rough("M40,600 L90,590 110,615 70,630Z",3,10), s2:rough("M150,690 L200,680 210,700 160,712Z",3,10), s3:rough("M260,760 L300,750 320,770 280,780Z",3,10)
};
const CITYG='translate(336,530) scale(0.45)';


/* ---------- island shapes and drawn mountains ---------- */
const WEST="M-700,-600 L-10,-600 -10,311 -48,338 -99,347 -138,338 -180,374 -189,407 -213,419 -236,446 -252,476 -252,506 -276,521 -312,530 -360,540 -400,545 -460,552 -700,560Z";
const SOUTH="M-700,640 L-440,598 -420,602 -340,580 -260,566 -195,552 -120,560 -40,562 10,558 36,560 52,574 70,600 96,640 120,700 120,900 -700,900Z";
const WISLES=[rough("M-176,460 L-150,452 -138,462 -146,478 -170,476Z",2,6),rough("M-128,446 L-114,442 -110,450 -124,454Z",1.5,5),rough("M-196,482 L-186,478 -182,488 -192,492Z",1.5,5)];
const SICILY='M302.8,505.5 L315.5,498.7 L332.5,505.5 L341.0,492.8 L362.2,488.5 L387.8,484.2 L396.2,492.8 L426.0,505.5 L451.5,503.8 L477.0,505.5 L515.2,503.8 L553.5,501.2 L583.2,497.0 L608.8,492.8 L621.5,488.5 L636.0,485.1 L630.0,501.2 L613.0,514.0 L600.2,531.0 L589.2,552.2 L579.0,582.0 L587.5,616.0 L600.2,641.5 L596.0,662.8 L589.2,690.8 L570.5,694.2 L549.2,675.5 L536.5,684.0 L515.2,671.2 L494.0,651.7 L477.0,648.3 L451.5,637.2 L421.8,616.0 L396.2,599.0 L358.0,582.0 L332.5,569.2 L307.0,560.8 L296.8,541.2 L294.2,522.5Z';
const ISLES0=[['M1.1,-34.1 L3.3,-23.1 L7.7,-19.8 L12.1,-18.0 L13.4,-4.4 L12.1,11.0 L7.7,26.4 L4.4,34.1 L1.1,30.8 L-4.4,24.2 L-11.0,16.5 L-12.1,11.4 L-14.3,3.3 L-13.9,-2.2 L-12.1,-11.0 L-8.8,-15.4 L-2.2,-22.0 L0.0,-30.8Z',785,428,-49],['M1.7,-36.6 L9.4,-34.0 L13.6,-28.9 L17.9,-22.1 L16.2,-10.2 L17.9,3.4 L15.3,17.0 L13.6,27.2 L9.4,30.6 L1.7,34.0 L-3.4,37.7 L-8.5,36.0 L-12.8,35.7 L-15.3,28.9 L-12.8,17.0 L-15.3,6.8 L-14.5,-6.8 L-17.9,-13.6 L-19.6,-22.1 L-20.4,-31.5 L-15.3,-30.6 L-10.2,-32.3Z',892,540,-49]];
const ISLES=ISLES0.map((a,i)=>[a[0],[800,900][i],[440,580][i],a[3]]);
const isle=(d,x,y,r,extra='')=>`<g transform="translate(${x},${y}) rotate(${r}) scale(1.5)">${extra}<path d="${d}" fill="#fff" stroke="#000" stroke-width="1.5" vector-effect="non-scaling-stroke"/></g>`;
const hs=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)};
/* mountains as shaded relief, after Swiss survey maps: a height field of
   ridges and branching spurs, lit from the northwest, dithered to black and white */
const RELIEF=new Map(); let reliefN=0;
const BAYER=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map(v=>(v+.5)/64);
/* gradient noise for the relief */
const PERM=Array.from({length:512},(_,i)=>Math.floor(hs(i%256,7.1)*256)),GX=Array.from({length:256},(_,i)=>Math.cos(i/256*6.2832)),GY=Array.from({length:256},(_,i)=>Math.sin(i/256*6.2832));
const GR=(i,j)=>{const q=PERM[(PERM[i&255]+j)&511];return[GX[q],GY[q]]};
function gn(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,f=t=>t*t*t*(t*(t*6-15)+10),u=f(fx),v=f(fy);
  const d=(i,j)=>{const g=GR(xi+i,yi+j);return g[0]*(fx-i)+g[1]*(fy-j)};
  const a=d(0,0),b=d(1,0),c=d(0,1),e=d(1,1);return a+(b-a)*u+(c-a)*v+(a-b-c+e)*u*v}
function ridged(x,y,oc=3){let s=0,amp=.6,fr=1,w=1;for(let o=0;o<oc;o++){let n=1-Math.abs(gn(x*fr,y*fr)*1.6);n=n*n*w;w=Math.min(1,n*1.6);s+=n*amp;amp*=.5;fr*=2.03}return s}
/* one hand-drawn peak, after sketch style 3: a jagged outline filled white so it hides
   the peaks behind, and a few ridge strokes running down its faces */
function inkPeak(x,y,h,seed){
  const r=(a)=>hs(seed*3.1+a,seed*.7-a), w=h*(.9+r(1)*.5), sx=x+(r(2)-.5)*h*.25, top=y-h;
  const jag=(x0,y0,x1,y1,n,amp)=>{const o=[];for(let i=1;i<n;i++){const t=i/n,b=t*(1-t)*4;o.push([x0+(x1-x0)*t+(r(i+9)-.5)*amp,y0+(y1-y0)*(t+(r(i+3)-.5)*.18*b)])}return o};
  /* left slope rises gently with a shoulder; right slope falls steeply then flattens */
  const L=[[x-w,y],...jag(x-w,y,sx,top,5,h*.12),[sx,top]];
  const sh=[sx+w*.28,top+h*.22+r(5)*h*.08];
  const R=[[sx,top],[sx+w*.1,top+h*.12],sh,...jag(sh[0],sh[1],x+w*1.05,y,4,h*.1),[x+w*1.05,y]];
  const outline=[...L,...R.slice(1)], f=p=>p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' L');
  let st='';
  /* strokes from the summit and the shoulder down the right face, and one or two down the left */
  const runs=[[sx,top,.55,.9],[sh[0],sh[1],.65,.75],[sx-w*.2,top+h*.25,-.55,.6]];
  if(r(7)>.4) runs.push([sx+w*.05,top+h*.05,.25,.7]);
  if(r(8)>.5) runs.push([sx-w*.45,top+h*.55,-.6,.4]);
  for(const[ax,ay,dir,len] of runs){const L2=h*len*(.8+r(ax)*.4),ex=ax+dir*L2*.75,ey=ay+L2,cx=ax+dir*L2*.15,cy=ay+L2*.55;
    st+=`M${ax.toFixed(1)},${ay.toFixed(1)}Q${cx.toFixed(1)},${cy.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`}
  return `<path d="M${f(outline)}Z" fill="#fff" stroke="none"/><path d="${st}" fill="none" stroke="#000" stroke-width=".7" stroke-linecap="round"/><path d="M${f(outline)}" fill="none" stroke="#000" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function relief(pts,h,gap,clip){
  const key=JSON.stringify([pts,h,gap]);
  if(!RELIEF.has(key)){
    const out=[];
    if(pts.length===1) out.push([pts[0][0],pts[0][1],h]);
    else for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,d]=pts[i],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/(gap*.8)));
      for(let j=0;j<n;j++){const t=(j+hs(i,j)*.3)/n,x=a+(c-a)*t,y=b+(d-b)*t;
        out.push([x,y+(hs(j,i)-.5)*gap*.25,h*(.65+hs(x,y)*.5)]);
        if(h>15&&hs(x,j)>.35) out.push([x+gap*.45,y+h*.35,h*(.45+hs(y,x)*.3)])}}
    RELIEF.set(key,out.sort((p,q)=>p[1]-q[1]).map((p,i)=>inkPeak(p[0],p[1],p[2],i+1+p[0]*.01)).join(''));
  }
  const id='rc'+(reliefN++);
  return (clip?`<clipPath id="${id}"><path d="${clip}"/></clipPath>`:'')+`<g pointer-events="none" ${clip?`clip-path="url(#${id})"`:''}>${RELIEF.get(key)}</g>`;
}
const MAINR=rough('M-10,-600 L1600,-600 1600,900 1000,620 970,540 940,500 900,470 860,430 820,390 780,350 730,320 680,300 620,290 560,300 500,312 480,318 452,326 424,318 410,302 380,295 320,285 260,290 200,300 140,290 80,300 0,310 -10,311 -10,-600Z',5,14), WESTR=rough(WEST,4,12);
const range=(pts,h,gap,clip)=>relief(pts,h,gap,clip);
const peak=(x,y,h,k,clip)=>relief([[x,y]],h,0,clip);

/* ---------- features: st = [[year, state, note]]; a null state removes it ---------- */
const F = [
 // city districts
 {id:'north',map:'city',kind:'District',name:'Reedmarsh',it:'Canneto',ph:1,d:'The northern district, from the railway station along the New Street to the bridge of shops. Working people, boatyards on the northern shore and the tall old houses by the ghetto square.',st:[[0,'place','']],draw:()=>dist('north')},
 {id:'castello',map:'city',kind:'District',name:'Arsenal Ward',it:'Castello',ph:1,d:'The eastern district around the state shipyard. Its people are the Arsenal workers (arsenalotti), who lost most of their old privileges when the ironworks came.',st:[[0,'place','']],draw:()=>dist('castello')},
 {id:'marco',map:'city',kind:'District',name:'Rota',it:'Rota',ph:1,d:'The heart of the city: the great square (Piazza Grande), the cathedral dome (Duomo) and the Rota’s palace, where the Mayor now sits.',st:[[0,'place','']],draw:()=>dist('marco')},
 {id:'polo',map:'city',kind:'District',name:'Bridgemarket',it:'Botteghe',ph:1,d:'The market district inside the bend of the great canal, beside the bridge of shops (Ponte delle Botteghe), where much of the city’s money changes hands.',st:[[0,'place','']],draw:()=>dist('polo')},
 {id:'croce',map:'city',kind:'District',name:'Saltwharf',it:'Saline',ph:1,d:'The western district, facing the mainland. Warehouses, the salt stores of the state monopoly and the city end of the bridges.',st:[[0,'place','']],draw:()=>dist('croce')},
 {id:'dorso',map:'city',kind:'District',name:'Hardback',it:'Dossoduro',ph:1,d:'The southern district on the firmest ground. Brotherhood halls (scuole), the city docks, the foreigners’ lodge and the long quay facing the island wards.',st:[[0,'place','']],draw:()=>dist('dorso')},
 {id:'wards',map:'city',kind:'District',name:'The island wards',it:'Marina Scura',d:'The crowded wards on the long island across the channel. Home to the newest arrivals from Calisty and to the Marina Scura family (cosca).',
   st:[[0,'old','Crowded wards of narrow alleys.'],[1822,'old','Filling with islanders and refugees who come for work.'],[1877,'old','Cholera kills thousands here in the summer of 1877.'],[1879,'building','The Board of Health is tearing the wards down to cut wide streets.'],[1886,'place','What was left after the clearances: Health Street, the Catwalk District and, offshore, the Stilts.']],
   draw:s=>`<path class="ol hl" d="${C.wards}" fill="url(#${s==='old'||s==='building'?'dense':'blk'})" stroke="#000" stroke-width="1.4"/>`},
 {id:'giorgio',map:'city',kind:'Island',name:'Monastery Isle',it:'San Giorgio',ph:1,d:'A small island facing the great square, held by an old monastery.',st:[[0,'place','']],
   draw:()=>`<path class="ol hl" d="${C.giorgio}" fill="url(#blk)" stroke="#000" stroke-width="1.4"/>${lbl(404,250,'Monastery Isle','s')}`},
 {id:'michele',map:'city',kind:'Island',name:'Cemetery Isle',it:'',ph:1,d:'A walled island north of the city where the dead are buried, away from the crowded parishes.',st:[[0,'place','']],
   draw:()=>`<path class="ol hl" d="${C.michele}" fill="url(#blk)" stroke="#000" stroke-width="1.4"/>${lbl(440,36,'Cemetery Isle','s')}`},
 {id:'canal',map:'city',kind:'Waterway',name:'The great canal',it:'Canal Grande',ph:1,d:'The reverse-S canal that splits the city in two, crossed only by the bridge of shops.',st:[[0,'place','']],draw:()=>''},
 {id:'shops',map:'city',kind:'Bridge',name:'Bridge of shops',it:'Ponte delle Botteghe',d:'The main bridge over the great canal, lined with shops on both sides. Much of the city’s money changes hands here.',st:[[0,'built','']],
   draw:()=>`<rect class="ol hl" x="310" y="121" width="16" height="6" fill="#fff" stroke="#000" stroke-width="1.3" transform="rotate(-20 318 124)"/>${lbl(326,117,'Bridge of shops','s')}`},
 {id:'piazza',map:'city',kind:'Square',name:'Great square',it:'Piazza Grande',d:'The city’s stage for ceremony, before the cathedral and the Rota’s palace.',st:[[0,'built','']],
   draw:()=>`<path class="ol" d="M330,166 L350,166 350,163 357,163 357,184 350,184 350,172 330,172Z" fill="#fff" stroke="#000" stroke-width="1"/>`},
 {id:'duomo',map:'city',kind:'Cathedral',name:'The dome',it:'Duomo',d:'The cathedral’s great dome, the tallest thing in the city, seen from anywhere on the lagoon. The great houses paid for it over generations.',st:[[0,'built','']],
   draw:()=>`<circle class="ol hl" cx="353" cy="157" r="5" fill="url(#d75)" stroke="#000" stroke-width="1.3"/><path d="M353,151v-4M351,149h4" stroke="#000"/>${lbl(361,152,'Dome','s')}`},
 {id:'rota',map:'city',kind:'Palace',name:'Palace of the Rota',it:'Palazzo della Rota',d:'Seat of the old Rota and its Priori until the reform of 1800. The Mayor (Gonfaloniere) took over the palace, the processions and the receiving of ambassadors.',
   st:[[0,'built','Seat of the Rota and its Priori.'],[1800,'built','The 1800 reform abolishes the Rota. The Mayor moves in.']],
   draw:()=>`<rect class="ol hl" x="359" y="170" width="8" height="12" fill="url(#d50)" stroke="#000" stroke-width="1.3"/>${lbl(372,196,'Palace','s')}`},
 {id:'fondaco',map:'city',kind:'Lodge',name:'Foreigners’ lodge',it:'Fondaco dei Forestieri',ph:1,d:'Foreign merchants must live and trade in this walled lodge by the docks, where the Republic can watch and tax them.',st:[[0,'built','']],
   draw:()=>`<rect class="ol hl" x="176" y="196" width="14" height="9" fill="url(#d50)" stroke="#000" stroke-width="1.3"/>${lbl(170,192,'Foreigners’ lodge','s')}`},
 {id:'docks',map:'city',kind:'Docks',name:'City docks',it:'Porto',ph:1,d:'The city’s own docks, where the families supply the foremen. Since 1888 some cargo goes to the railway quays at the Landing instead.',st:[[0,'built','']],
   draw:()=>`<g class="ol hl" fill="#fff" stroke="#000" stroke-width="1.1"><rect x="112" y="192" width="5" height="14"/><rect x="124" y="196" width="5" height="14"/><rect x="136" y="200" width="5" height="13"/></g>${lbl(104,222,'City docks','s')}`},
 {id:'foundling',map:'city',kind:'Hospital',name:'Foundling hospital',it:'Ospedale dei Trovatelli',ph:1,d:'A long arcaded hospital for abandoned children, paid for by a guild. A wheel in its wall lets a mother leave her baby in secret.',st:[[0,'built','']],
   draw:()=>`<rect class="ol hl" x="378" y="172" width="22" height="5" fill="url(#d50)" stroke="#000" stroke-width="1.1"/>`},
 {id:'arsenal',map:'city',kind:'Shipyard',name:'The Arsenal',it:'Arsenale',d:'The state shipyard, the city’s largest works.',
   st:[[0,'built','The old state shipyard, building sailing warships by hand.'],[1856,'building','Being rebuilt as an ironworks for iron steamships and ironclads (corazzate).'],[1866,'built','An ironworks that builds ironclads. The fleet is the strongest of any power. It cost far more than planned.']],
   draw:s=>{return `<g class="ol"><path class="hl" d="M436,140 L476,136 484,146 482,168 450,172 436,166Z" fill="#fff" stroke="#000" stroke-width="1.5" ${s==='building'?'stroke-dasharray="5 3"':''}/><path d="M472,142 v24 h-30 v-5 h25 v-19z" fill="url(#${Y<1856?'d25':'d75'})" stroke="#000" stroke-width="1.2"/></g>${lbl(406,140,'Arsenal','s')}`}},
 {id:'drydock',map:'city',kind:'Dry dock',name:'The great dry dock',it:'Bacino Grande',d:'A stone dry dock large enough for the newest ironclads, with a great crane to lift their guns aboard. The navy paid for it from the sea toll and warship sales, so the city’s debts never touched it.',
   st:[[1880,'building','Being dug, with the navy’s own money.'],[1885,'built','Finished. One of only two great works completed after the crash.']],
   draw:s=>`<g class="ol hl"><rect x="441" y="144" width="7" height="14" fill="${s==='built'?'#fff':'url(#d25)'}" stroke="#000" stroke-width="1.3" ${s==='building'?'stroke-dasharray="3 2"':''}/>${s==='built'?'<path d="M444,142 v-7 h8 M444,135 l6,6" stroke="#000" stroke-width="1.3" fill="none"/>':''}</g>`},
 {id:'convents',map:'city',kind:'Convents',name:'Two old convents and a canal',it:'',d:'Two convents and a canal at the east end of the city. The reformers pulled them down and filled in the canal to make the Public Gardens.',
   st:[[0,'old','Standing. Pulled down from 1806.'],[1806,null]],
   draw:()=>`<path d="M472,214 C482,206 494,204 508,208" stroke="#000" stroke-width="5" fill="none"/><path d="M472,214 C482,206 494,204 508,208" stroke="#fff" stroke-width="3.2" fill="none"/><g class="ol hl" fill="url(#d50)" stroke="#000" stroke-width="1.1"><path d="M478,192h11v5h-4v8h-3v-8h-4z"/><path d="M492,214h11v5h-4v8h-3v-8h-4z"/></g>${lbl(458,186,'Convents','s')}`},
 {id:'gardens',map:'city',kind:'Park',name:'Public Gardens',it:'Giardini Pubblici',d:'The city’s first public park. Still loved, though it lies far from the poor wards.',
   st:[[1806,'building','Being laid out where the convents stood.'],[1810,'built','Open. The city’s first public park.']],
   draw:s=>`<path class="ol hl" d="M470,192 L494,190 512,212 506,232 488,228 474,212Z" fill="url(#${s==='built'?'trees':'d25'})" stroke="#000" stroke-width="1.3" ${s==='building'?'stroke-dasharray="4 3"':''}/>${lbl(486,266,'Public Gardens','s')}`},
 {id:'oldcanal',map:'city',kind:'Canal',name:'Old northern canal and houses',it:'',d:'A canal and rows of houses across the north of the city. They were filled in and pulled down in 1869 to cut the New Street. The families who lost their houses were paid little.',
   st:[[0,'old','Standing.'],[1869,null]],
   draw:()=>`<g class="ol"><path d="${NS}" stroke="#000" stroke-width="7" fill="none"/><path class="hl" d="${NS}" stroke="#fff" stroke-width="5" fill="none"/></g>`},
 {id:'newstreet',map:'city',kind:'Street',name:'The New Street',it:'Strada Nuova',d:'A straight, wide street through the crowded north, from the railway station to the bridge of shops.',
   st:[[1869,'building','The machine (Macchina) is filling canals and pulling down hundreds of houses.'],[1871,'built','Open. A success for trade and traffic.']],
   draw:s=>`<g class="ol"><path d="${NS}" stroke="#000" stroke-width="4" fill="none"/><path class="hl" d="${NS}" stroke="#fff" stroke-width="2.2" fill="none" ${s==='building'?'stroke-dasharray="5 3"':''}/></g>${lbl(212,60,'New Street','s')}`},
 {id:'station',map:'city',kind:'Station',name:'Railway station',it:'Stazione',ph:1,d:'The city end of the railway bridge.',st:[[1848,'built','']],
   draw:()=>`<rect class="ol hl" x="170" y="82" width="16" height="8" fill="#000" stroke="#000" transform="rotate(-30 178 86)"/>${lbl(140,102,'Station','s')}`},
 {id:'rail',map:'city',kind:'Railway bridge',name:'Railway bridge',it:'Ponte della Ferrovia',d:'A bridge of brick arches that carries the railway across the lagoon and joined the city to the mainland by land for the first time.',
   st:[[1843,'building','Being built with shares sold at home and abroad.'],[1848,'built','Open. The telegraph follows it to the mainland.']],
   draw:s=>{const p='M-200,-245 L80,-20 L156,52 L172,82';return `<g class="ol"><path d="${p}" stroke="#000" stroke-width="6" fill="none" ${s==='building'?'stroke-dasharray="9 5"':''}/><path class="hl" d="${p}" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="4 4"/><path d="${p}" stroke="transparent" stroke-width="16" fill="none"/></g>${lbl(150,24,'Railway bridge','s')}`}},
 {id:'roadbridge',map:'city',kind:'Road bridge',name:'The road bridge',it:'Ponte della Strada',ph:1,d:'A second bridge beside the railway, for carts and wagons, so goods can reach the docks without paying the railway. Sevakoy’s first great work.',
   st:[[1875,'planned','Planned. The railway company and the boatmen fight it.'],[1877,'planned','Dropped. The crash ends the plan.'],[1893,'building','The Senate’s Bridge Board (Provveditori al Ponte) is building it. Sevakoy calls the engineers home.'],[1894,'stalled','Stopped. The Slaughter (Mattanza) shuts the docks and the building sites.'],[1897,'building','Work starts again after the Peace (Paci).']],
   draw:s=>roadB(s,'M-200,-292 L40,-20 L96,44 L100,70','M-200,-292 L70,14',[70,14],[58,38,'Road bridge'])},
 {id:'head',map:'city',kind:'Made land',name:'The bridgehead',it:'Testa di Ponte',ph:1,d:'New ground being raised at the city end of the road bridge, for carts, wagons and a customs post.',
   st:[[1893,'building','Being filled with stone and mud as the bridge comes across.'],[1894,'stalled','Half filled. Work stopped by the Slaughter.'],[1897,'building','Filling again.']],
   draw:s=>`<path class="ol hl" d="${C.head}" fill="url(#${s==='building'?'d25':'hatch'})" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3"/>`},
 {id:'health',map:'city',kind:'Street',name:'Health Street',it:'Via del Risanamento',d:'The one wide street the Board of Health cut through the island wards, blaming the alleys’ bad air for cholera rather than the dirty water.',
   st:[[1879,'building','Being cut. Thousands lose their homes and few are rehoused.'],[1886,'built','Finished. The only street of the plan that was ever built.']],
   draw:s=>`<g class="ol"><path fill="none" d="M162,258 C196,262 240,272 290,276 S330,272 350,262" stroke="#000" stroke-width="6.5"/><path fill="none" class="hl" d="M162,258 C196,262 240,272 290,276 S330,272 350,262" stroke="#fff" stroke-width="4" ${s==='building'?'stroke-dasharray="5 3"':''}/></g>${lbl(196,254,'Health Street','s')}`},
 {id:'catwalk',map:'city',kind:'District',name:'The Catwalk District',it:'Passerelle',d:'The poor who stayed built upward, piling new floors onto old houses until they leaned across the alleys, then laid plank bridges from roof to roof. The windwalkers’ favorite ground.',
   st:[[1879,'building','Growing as the clearances push people together.'],[1886,'built','Tall, crowded houses joined roof to roof by plank bridges.']],
   draw:s=>`<path class="ol hl" d="${C.catwalk}" fill="url(#d75)" stroke="#000" stroke-width="1.5"/><path d="M318,262 l3,30 M334,256 l0,32 M350,250 l2,26 M362,244 l-2,16" stroke="#fff" stroke-width="1.1"/>${lbl(372,288,'Catwalks','s')}`},
 {id:'stilts',map:'city',kind:'Settlement',name:'The Stilts',it:'Palafitte',d:'Those with nowhere else to go built stilt houses on the shallows off the Dark Shore, beyond the docks.',
   st:[[1880,'building','The first stilt houses go up on the shallows.'],[1886,'built','A whole settlement on planks over the water.']],
   draw:s=>{const n=s==='built'?14:5;let r='';for(let i=0;i<n;i++){const x=150+i*12+(i%3)*2,y=302+(i%2)*7;r+=`<rect x="${x}" y="${y}" width="7" height="5" fill="#fff" stroke="#000" stroke-width=".9"/><path d="M${x+1},${y+5}v3M${x+6},${y+5}v3" stroke="#000" stroke-width=".9"/>`}
     return `<g class="ol hl">${r}<rect x="146" y="298" width="${n*12+8}" height="22" fill="transparent"/></g>${lbl(150+n*12+10,312,'The Stilts','s')}`}},
 {id:'ferries',map:'city',kind:'Ferry routes',name:'Steam ferries',it:'Vaporetti',d:'Private steamboats between the city, the islands and the mainland. The boatmen (barcaioli) struck against them for decades and won limits on their hours and stops.',st:[[1830,'built','']],
   draw:()=>{const p='M352,86 C362,72 376,62 390,58 M540,250 C556,252 572,250 590,246 M86,200 C70,206 56,210 30,214';return `<g class="ol"><path class="hl" d="${p}" stroke="#000" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/><path d="${p}" stroke="transparent" stroke-width="12" fill="none"/></g>`}},
 // lagoon
 {id:'l-city',map:'lagoon',kind:'Capital',name:'Requenna',it:'',d:'The city on its islands. Click to open the city map.',st:[[0,'place','']],go:'city',
   draw:()=>`<g transform="${CITYG}" pointer-events="none">${[...LAND.map(k=>C[k]),C.wards,C.giorgio].map(d=>rings(d,[20,13,6])).join('')}</g><g class="ol hl" transform="${CITYG}">${LAND.map(k=>`<path d="${C[k]}" fill="url(#blk)" stroke="#000" stroke-width="3"/>`).join('')}<path d="${C.wards}" fill="url(#blk)" stroke="#000" stroke-width="3"/><path d="${C.giorgio}" fill="url(#blk)" stroke="#000" stroke-width="3"/><path d="${C.canal}" stroke="#000" stroke-width="12" fill="none"/><path d="${C.canal}" stroke="#fff" stroke-width="9" fill="none"/></g>${lbl(436,604,'Requenna','r')}`},
 {id:'l-main',map:'lagoon',kind:'Province',name:'The mainland',it:'Terraferma',d:'Farmland, rivers and old towns ruled by governors sent from the capital. Its people are subjects with no vote in the city.',st:[[0,'place','']],
   draw:()=>`<path class="ol" d="${L.main}" fill="#fff" stroke="#000" stroke-width="2"/>${lbl(120,200,'The mainland','r')}`},
 {id:'l-marsh',map:'lagoon',kind:'Reclaimed land',name:'The shore marshes',it:'Barene',ph:1,d:'Marshes along the mainland shore. Windmills, then steam pumps, turned them into farmland and building land. The Landing’s factories stand on that ground today.',
   st:[[0,'old','Undrained marsh.'],[1805,'building','Being drained, first by windmills.'],[1830,'built','Drained by steam pumps. Farmland and building land.']],
   draw:s=>`<path class="ol hl" d="${rough('M0,452 L60,442 120,432 150,440 140,480 90,500 0,510Z',4,12)}" fill="url(#${s==='old'?'marsh':s==='building'?'d25':'field'})" stroke="#000" stroke-width="1.4"/>`},
 {id:'l-landing',map:'lagoon',kind:'Mainland town',name:'The Landing',it:'Approdo',d:'The shore town where the railway bridge reaches the mainland.',
   st:[[0,'old','A fishing village.'],[1848,'built','Rail yards, gasworks and foundries are rising around the station.'],[1870,'built','The fastest-growing town in the Republic, and the ugliest. Tens of thousands of workers, none of whom can vote.']],
   draw:s=>s==='old'?`<g class="ol hl"><rect x="196" y="418" width="26" height="18" fill="url(#d50)" stroke="#000" stroke-width="1.4"/></g>${lbl(160,410,'Landing (village)','s')}`
     :`<path class="ol hl" d="M150,376 L262,364 282,402 250,440 200,452 150,440Z" fill="url(#blk)" stroke="#000" stroke-width="1.6"/><path d="M166,396 l7,-7v7l7,-7v7l7,-7v7 M214,386 l7,-7v7l7,-7v7" stroke="#000" stroke-width="1.6" fill="none"/>${lbl(170,362,'The Landing','i')}`},
 {id:'l-quays',map:'lagoon',kind:'Quays',name:'Railway quays',it:'Banchine della Ferrovia',d:'Stone quays and warehouses where ships unload straight onto the railway company’s trains. Paid with its own shares. The company’s guards keep the families out.',
   st:[[1882,'building','The railway company is building them.'],[1888,'built','Open. Cargo that once came through the city docks now lands here.']],
   draw:s=>`<g class="ol hl" fill="url(#d50)" stroke="#000" stroke-width="1.4" ${s==='building'?'stroke-dasharray="3 2"':''}><rect x="126" y="448" width="54" height="9"/><rect x="132" y="466" width="44" height="9"/></g>${lbl(110,494,'Railway quays','s')}`},
 {id:'l-rail',map:'lagoon',kind:'Railway bridge',name:'Railway bridge',it:'Ponte della Ferrovia',d:'A bridge of brick arches across the lagoon, the first land link between the city and the mainland.',
   st:[[1843,'building','Being built.'],[1848,'built','Open.']],
   draw:s=>{const p='M232,440 L398,570';return `<g class="ol"><path d="${p}" stroke="#000" stroke-width="7" fill="none" ${s==='building'?'stroke-dasharray="10 6"':''}/><path fill="none" class="hl" d="${p}" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/><path d="${p}" stroke="transparent" stroke-width="18"/></g>${lbl(310,500,'Railway bridge','s')}`}},
 {id:'l-road',map:'lagoon',kind:'Road bridge',name:'The road bridge',it:'Ponte della Strada',ph:1,d:'A second bridge beside the railway for carts and wagons. Sevakoy’s first great work.',
   st:[[1875,'planned','Planned. The railway company and the boatmen fight it.'],[1877,'planned','Dropped. The crash ends the plan.'],[1893,'building','The Bridge Board is building it.'],[1894,'stalled','Stopped by the Slaughter.'],[1897,'building','Work starts again after the Peace.']],
   draw:s=>roadB(s,'M214,450 L371,585','M214,450 L290,520',[290,520],[226,530,'Road bridge'])},
 {id:'l-aq',map:'lagoon',kind:'Aqueduct',name:'The aqueduct',it:'Acquedotto',d:'A pipe under the lagoon to bring fresh water from the mainland rivers to the city’s cisterns. The contractors were friends of the ward bosses, and half the money disappeared.',
   st:[[1871,'building','The pipe is being laid from the mainland.'],[1877,'stalled','Stopped halfway across the lagoon by the crash. Unfinished.']],
   draw:s=>{const full='M90,500 L368,633',e=s==='building'?[170,543]:[222,570];return `<g class="ol"><path d="${full}" stroke="#000" stroke-width="1.2" stroke-dasharray="1 5" fill="none"/><path class="hl" d="M90,500 L${e}" stroke="#000" stroke-width="5" fill="none"/><circle cx="${e[0]}" cy="${e[1]}" r="5" fill="#fff" stroke="#000" stroke-width="1.6"/><path d="${full}" stroke="transparent" stroke-width="18"/></g>${lbl(110,560,'Aqueduct','s')}`}},
{id:'l-murano',map:'lagoon',kind:'Island',name:'Vetrara',it:'the glass island',d:'The glassmakers’ island north of the city. The furnaces were moved here long ago so their fires could not reach the city’s wooden roofs.',st:[[0,'place','']],
   draw:()=>`<path class="ol hl" d="${L.murano}" fill="url(#blk)" stroke="#000" stroke-width="1.8"/>${lbl(590,425,'Vetrara','i')}`},
 {id:'l-lido',map:'lagoon',kind:'Sandbars',name:'The sandbars',it:'Lidi',d:'A line of long sandbar islands that shields the lagoon from the open sea.',st:[[0,'place','']],
   draw:()=>`<path class="ol hl" d="${L.lido}" fill="#fff" stroke="#000" stroke-width="1.8"/>${lbl(700,700,'The sandbars','i')}`},
 {id:'l-newisland',map:'lagoon',kind:'Made land',name:'The New Island',it:'Isola Nuova',d:'Dredgers dumped their mud on the shallows south of the city to build an island for housing and warehouses. The mud never settled.',
   st:[[1868,'building','Being built from dredged mud.'],[1875,'built','Finished. Lots sell in the New Land Fever.'],[1878,'stalled','Half has sunk back under the tide, and the warehouses on the other half have cracked.']],
   draw:s=>{const full=rough('M431.8,734.6 L450.1,734.9 L456.9,728.9 L461.2,722.5 L483.5,725.0 L507.7,732.4 L530.9,744.7 L542.1,752.6 L535.7,756.7 L523.2,763.3 L508.7,771.2 L500.2,771.3 L486.4,772.0 L477.8,769.4 L464.3,763.6 L458.4,756.8 L450.0,744.0 L436.7,737.5Z',1.5,6);
     if(s==='stalled') return `<defs><clipPath id="nhalf"><rect x="0" y="600" width="486.95000000000005" height="300"/></clipPath></defs><g class="ol"><path d="${full}" fill="none" stroke="#000" stroke-dasharray="3 3"/><path class="hl" d="${full}" clip-path="url(#nhalf)" fill="url(#hatch)" stroke="#000" stroke-width="1.6"/></g>${lbl(440,790,'The New Island','i')}`;
     return `<path class="ol hl" d="${full}" fill="url(#${s==='built'?'blk':'d25'})" stroke="#000" stroke-width="1.6" ${s==='building'?'stroke-dasharray="4 3"':''}/>${lbl(440,790,'The New Island','i')}`}},
 {id:'l-ferries',map:'lagoon',kind:'Ferry routes',name:'Steam ferries',it:'Vaporetti',d:'Private steamboats between the city, the islands and the mainland. The boatmen fought them for decades.',st:[[1830,'built','']],
   draw:()=>{const p='M498,566 C540,558 584,534 598,496 M498,566 C514,548 532,532 548,523 M600,650 C680,650 740,640 806,610 M366,598 C320,576 250,538 160,504';return `<g class="ol"><path class="hl" d="${p}" stroke="#000" stroke-width="1.5" stroke-dasharray="6 5" fill="none"/><path d="${p}" stroke="transparent" stroke-width="16" fill="none"/></g>`}},

 // region
 {id:'r-west',map:'region',kind:'Neighbors',name:'The western kingdoms',it:'',ph:1,d:'The old kingdoms west of the Republic, reached by the road through Whitetower.',st:[[0,'place','']],
   draw:()=>`<path class="ol hl" d="${rough(WEST,4,12)}" fill="#fff" stroke="#000" stroke-width="2"/><path d="M-10,0 L-10,311" stroke="#000" stroke-width="1.6" stroke-dasharray="12 4 2 4"/>${range([[-330,352],[-270,358],[-200,364]],20,18,WESTR)}${lbl(-360,200,'The western kingdoms','r')}${lbl(-300,460,'The western sea','i')}`},
 {id:'r-south',map:'region',kind:'Coast',name:'The southern shore',it:'',ph:1,d:'The far shore across the western sea, south of Calisty.',st:[[0,'place','']],
   draw:()=>`<path class="ol hl" d="${rough(SOUTH,4,12)}" fill="#fff" stroke="#000" stroke-width="2"/>${lbl(-260,640,'The southern shore','r')}`},
 {id:'r-isles',map:'region',kind:'Islands',name:'The western isles',it:'',ph:1,d:'Three islands off the western kingdoms.',st:[[0,'place','']],
   draw:()=>`<g class="ol hl">${WISLES.map(d=>`<path d="${d}" fill="#fff" stroke="#000" stroke-width="1.5"/>`).join('')}</g>`},
 {id:'r-main',map:'region',kind:'Province',name:'The mainland',it:'Terraferma',d:'Farmland, rivers and old towns that Requenna conquered or bought. Ruled by governors (Rettori) sent by the Senate. Its people are subjects with no vote in the capital.',st:[[0,'place','']],
   draw:()=>`<path class="ol" d="${MAINR}" fill="#fff" stroke="#000" stroke-width="2"/>`},
 {id:'r-city',map:'region',kind:'Capital',name:'Requenna and its lagoon',it:'',d:'The capital, on a cluster of islands in a shallow lagoon. About 250,000 of the Republic’s 5 million people live here, and only they take part in government. Click to open the lagoon map.',st:[[0,'place','']],go:'lagoon',
   draw:()=>`<g class="ol hl"><ellipse cx="452" cy="318" rx="34" ry="12" fill="url(#wave)" stroke="#000"/><path d="M440,314l6-4 10 1 6 4-5 5-12 1z" fill="#000"/></g>${lbl(424,350,'Requenna','r')}`},
 {id:'r-landing',map:'region',kind:'Town',name:'The Landing',it:'Approdo',d:'Rail yards, gasworks, foundries and the crowded housing of their workers. The fastest-growing town in the Republic.',st:[[0,'old','A fishing village.'],[1848,'built','']],
   draw:()=>town(420,290,'The Landing',-74,-6)},
 {id:'r-ermo',map:'region',kind:'Town',name:'Saint Ermo',it:'Sant’Ermo',d:'The oldest and proudest mainland town, an hour inland by rail. The university, the law school and the Polytechnic. Its students are the most radical.',
   st:[[0,'built',''],[1888,'built','Petitions the Senate for a Mainland Council. The military police clear the student marches.'],[1889,'built','']],draw:()=>town(340,224,'Saint Ermo',8,-6)},
 {id:'r-white',map:'region',kind:'Town',name:'Whitetower',it:'Torrebianca',d:'A walled city on the great river, where the plain meets the mountains, on the road to the kingdoms of the west. The Republic’s largest garrison.',
   st:[[0,'built',''],[1888,'built','Joins the petition for a Mainland Council.'],[1889,'built','']],draw:()=>town(190,168,'Whitetower',8,-6,1)},
 {id:'r-deep',map:'region',kind:'Town',name:'Deepvale',it:'Valfonda',d:'A mill town in the foothills, built by one family of mill owners around their silk and wool mills.',
   st:[[0,'built',''],[1888,'built','Joins the petition for a Mainland Council.'],[1889,'built','']],draw:()=>town(520,130,'Deepvale',8,-6)},
 {id:'r-riviera',map:'region',kind:'River',name:'The Riviera',it:'Riviera',d:'A stretch of river lined with the great families’ country villas, a few hours upriver from the lagoon by boat.',st:[[0,'place','']],
   draw:()=>{const p='M190,168 C240,190 260,240 300,250 S380,262 430,302';return `<g class="ol"><path class="hl" d="${p}" stroke="#000" stroke-width="2.5" fill="none"/><path d="${p}" stroke="transparent" stroke-width="16" fill="none"/></g><g fill="#000">${[[276,240],[292,256],[312,246],[330,262],[350,256]].map(([x,y])=>`<rect x="${x}" y="${y}" width="5" height="4"/>`).join('')}</g>${lbl(250,282,'The Riviera','i')}`}},
 {id:'r-railway',map:'region',kind:'Railway',name:'Mainland railway',it:'',ph:1,d:'The line from the Landing inland to Saint Ermo and Whitetower.',st:[[1848,'built','']],
   draw:()=>{const p='M420,290 L340,224 L190,168';return `<g class="ol"><path class="hl" d="${p}" stroke="#000" stroke-width="4" fill="none"/><path d="${p}" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/><path d="${p}" stroke="transparent" stroke-width="14" fill="none"/></g>`}},
{id:'r-confini',map:'region',kind:'Frontier',name:'The mountain frontier',it:'Confini',d:'A strip of mountains behind the coast, bordering a larger empire. Held by forts and by local clans paid to guard the border.',st:[[0,'place','']],
   draw:()=>`<g class="ol">${range([[690,240],[760,262],[830,280],[890,320],[940,380],[985,450]],34,26,MAINR)}${range([[720,300],[790,330],[860,370],[910,430]],22,24,MAINR)}<path d="M680,220 L990,330 990,470 900,440 700,320Z" fill="transparent"/></g>${lbl(760,218,'The Confini','r')}`},
 {id:'r-empire',map:'region',kind:'Neighbor',name:'The Empire',it:'',d:'The larger empire beyond the mountain frontier, and Sevakoy’s homeland.',st:[[0,'place','']],
   draw:()=>`<g class="ol"><path d="M640,0 L1000,0 1000,300 C820,190 700,120 640,0Z" fill="transparent"/></g>${lbl(700,50,'The Empire','r')}`},
{id:'r-stato',map:'region',kind:'Province',name:'The coast and the islands',it:'Stato di Mare',d:'A long coast and a chain of islands holding Requenna’s ports, fortresses and naval bases. Domed churches with gold mosaics under Requennese walls.',st:[[0,'place','']],
   draw:()=>`<g class="ol hl">${ISLES.map(([d,x,y,r])=>isle(d,x,y,r)).join('')}${[[742,388,5],[960,625,6],[835,486,3]].map(([x,y,r])=>`<path d="${rough(`M${x-r},${y} L${x},${y-r} ${x+r*1.4},${y} ${x},${y+r}Z`,1,4)}" fill="#fff" stroke="#000" stroke-width="1.3"/>`).join('')}</g>${lbl(640,470,'Coast & islands','r')}`},
{id:'r-calisty',map:'region',kind:'Island',name:'Calisty',it:'Calistia',d:'The great island across the southern sea, home of the true mafia. Conquered many times and never held.',
   st:[[0,'place','Independent of Requenna.'],[1822,'place','Requenna holds the north as a colony, in name. Outside the ports, the families (cosche) rule.']],
   draw:()=>`<path class="ol hl" d="${rough(SICILY,2.5,9)}" fill="#fff" stroke="#000" stroke-width="2"/><g pointer-events="none">${range([[432,524],[470,526],[505,524],[540,522]],18,16,SICILY)}${peak(560,548,30,1.4,SICILY)}${range([[420,580],[470,590],[510,592]],12,15,SICILY)}</g>${lbl(400,640,'Calisty','r')}`},
{id:'r-colony',map:'region',kind:'Colony',name:'The northern colony',it:'',d:'The island’s north, from the coast to the mountains.',
   st:[[1822,'built','Taken by Requenna in 1822. The governor holds it in name. The ports are the only part Requenna truly holds.']],
   draw:()=>{const p='M296,566 C380,560 480,556 590,552';return `<g class="ol"><path d="${p}" stroke="#000" stroke-width="1.8" stroke-dasharray="6 4" fill="none"/><path d="${p}" stroke="transparent" stroke-width="16" fill="none"/></g>${lbl(300,560,'Colony line','s')}`}},
{id:'r-port',map:'region',kind:'Port',name:'The colony port',it:'',ph:1,d:'The colony’s main port. Its water-gate quarter (Porta d’Acqua) gives one of the four families its name. Rebuilt by Requenna with new quays, a fort and a customs house.',
   st:[[0,'old','An old island port.'],[1822,'building','Requenna is rebuilding it with quays, a fort and a customs house.'],[1840,'built','']],
   draw:()=>town(392,490,'Port (Porta d’Acqua)',-150,-8,1)},
{id:'r-crail',map:'region',kind:'Railway',name:'The colony railway',it:'',d:'A railway from the colony port across the northern hills, meant to bring soldiers and tax men into the villages without passing through the families’ hands.',
   st:[[1868,'building','Crawling forward. The families control the land, the labor and the contracts.'],[1877,'stalled','Stopped in the foothills by the crash.'],[1879,'stalled','Stuck in the foothills. Sold to a foreign company.']],
   draw:s=>`<g class="ol"><path class="hl" d="${s==='building'?'M392,490 L397,510':'M392,490 L398,514 L404,542'}" stroke="#000" stroke-width="4" fill="none"/><path d="M392,490 L398,514 L404,542 L400,572 L418,604 L462,603" stroke="#000" stroke-dasharray="1 4" fill="none"/>${s==='stalled'?'<path d="M399,537l10,10M409,537l-10,10" stroke="#000" stroke-width="1.8"/>':''}<path d="M392,490 L404,542" stroke="transparent" stroke-width="14"/></g>`},
{id:'r-racal',map:'region',kind:'Village',name:'Racalmora',it:'',d:'A dark village in Calisty’s mountains. Its men are the oldest and hardest of the four families, and the boss of all bosses was theirs.',st:[[0,'place','']],draw:()=>town(468,600,'Racalmora',10,4)},
{id:'r-cala',map:'region',kind:'Cove',name:'Cala d’Mera',it:'',d:'A cove on the island’s coast. Its men are blood kin, rich from smuggling and the most bound to the old ways.',st:[[0,'place','']],draw:()=>town(341,497,'Cala d’Mera',-30,24)},
{id:'r-route',map:'region',kind:'Sea route',name:'The southern crossing',it:'',d:'Steamers, troops and emigrants pass between the lagoon and the colony port. When the island’s poor went north for work, the families followed them.',st:[[1822,'built','']],
   draw:()=>{const p='M452,332 C450,390 400,430 394,482';return `<g class="ol"><path class="hl" d="${p}" stroke="#000" stroke-width="1.5" stroke-dasharray="6 5" fill="none"/><path d="${p}" stroke="transparent" stroke-width="14" fill="none"/></g>`}},
];

/* ---------- helpers ---------- */
const NS='M186,86 C204,74 226,68 250,68 S292,74 306,90 S318,110 318,118';
function lbl(x,y,t,c){return `<text class="lbl ${c}" x="${x}" y="${y}">${t}</text>`}
function dist(k){return `<path class="ol hl" d="${C[k]}" fill="url(#blk)" stroke="#000" stroke-width="1.8"/>`}
function town(x,y,name,dx,dy,big){const r=big?6:4.5;return `<g class="ol hl"><rect x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" fill="#000" stroke="#000"/><circle cx="${x}" cy="${y}" r="13" fill="transparent"/></g>${lbl(x+dx,y+dy,name,'s')}`}
function roadB(s,full,half,end,lab){
  const hit=`<path d="${full}" stroke="transparent" stroke-width="18" fill="none"/>`;
  if(s==='planned') return `<g class="ol"><path class="hl" d="${full}" stroke="#000" stroke-width="2.2" stroke-dasharray="2 5" fill="none"/>${hit}</g>${lbl(lab[0],lab[1],lab[2]+' (planned)','s')}`;
  return `<g class="ol"><path d="${full}" stroke="#000" stroke-width="1.2" stroke-dasharray="2 5" fill="none"/><path class="hl" d="${half}" stroke="#000" stroke-width="6" fill="none"/>${s==='stalled'?`<path d="M${end[0]-6},${end[1]-6}l12,12M${end[0]+6},${end[1]-6}l-12,12" stroke="#000" stroke-width="2"/>`:`<circle cx="${end[0]}" cy="${end[1]}" r="4.5" fill="#fff" stroke="#000" stroke-width="1.6"/>`}${hit}</g>${lbl(lab[0],lab[1],lab[2],'s')}`;
}
const distLabels=[['north',240,40,'Reedmarsh'],['castello',402,112,'Arsenal Ward'],['marco',298,180,'Rota'],['polo',226,116,'Bridgemarket'],['croce',112,126,'Saltwharf'],['dorso',190,168,'Hardback']];

const YEARS=[1800,1806,1810,1822,1830,1848,1856,1866,1869,1871,1875,1877,1879,1880,1885,1886,1888,1893,1894,1897];
const NOTES={
 1800:['The reform','The reform of 1800 abolishes the Rota and its Priori. The Mayor takes over their palace. The Polytechnic is founded in Saint Ermo, and the Republic may now charter companies.'],
 1806:['A park for the city','Reformers pull down two convents at the east end and fill in a canal to make the city’s first public park. Windmills have begun draining the shore marshes.'],
 1810:['The Gardens open','The Public Gardens open. Draining the mainland marshes goes on.'],
 1822:['Calisty taken','Requenna takes the northern region of Calisty as a colony and begins rebuilding its port.'],
 1830:['Steam on the lagoon','The first steam ferries cross the lagoon, and the boatmen strike against them. Steam pumps finish draining the shore marshes. Gas lighting follows.'],
 1848:['The railway bridge','The railway bridge joins the city to the mainland by land for the first time. The Landing begins to grow from a fishing village into an industrial town.'],
 1856:['Iron at the Arsenal','The Arsenal begins rebuilding itself as an ironworks.'],
 1866:['Ironclads','The Arsenal builds ironclads, and the fleet becomes the strongest of any power.'],
 1869:['The New Street cut','The machine cuts the New Street through the north, filling canals and pulling down hundreds of houses. Dredgers are building the New Island, and the colony railway has begun.'],
 1871:['Land fever','The New Street opens. Work begins on the aqueduct. Men borrow to buy lots on the New Island and along the New Street.'],
 1875:['A bridge on paper','The New Island is finished. A road bridge to the mainland is planned, and the railway company and the boatmen fight it.'],
 1877:['The crash','The Credit Company fails and the city cannot pay its contractors. The aqueduct stops halfway across the lagoon and the colony railway stops in the foothills. In the summer cholera kills thousands in the island wards.'],
 1879:['The clearances','The Debt Board takes the salt tax and customs. The Board of Health begins tearing down the island wards to cut Health Street. The colony railway is sold abroad.'],
 1880:['Half an island','The Arsenal begins its great dry dock with the navy’s own money. Half the New Island has sunk. The first stilt houses rise off the Dark Shore.'],
 1885:['The dry dock','The great dry dock is finished, one of only two great works completed after the crash.'],
 1886:['Catwalks and stilts','Health Street is finished. The poor who stayed have built the Catwalk District, and the rest live on the Stilts.'],
 1888:['Quays and a petition','The railway company opens its quays at the Landing. Saint Ermo, Whitetower and Deepvale petition the Senate for a Mainland Council, and the Senate never votes on it.'],
 1893:['The Bridge Board','A year after Sevakoy arrives, the Senate creates the Bridge Board to build the road bridge, with his in-laws as its commissioners.'],
 1894:['The Slaughter','The boss of all bosses is shot on the steps of his church. The fighting stops the docks, the building sites and the bridge.'],
 1897:['The present','The Peace ends the Slaughter, and work on the road bridge starts again. Half an aqueduct, half an island and a city of catwalks are still waiting.'],
};

let Y=1897, view='city', pinned=null;
const $=i=>document.getElementById(i);
const stateAt=(f,y)=>{let s;for(const e of f.st) if(e[0]<=y) s=e; return s&&s[1]?s:null};
const ORDER=['city','lagoon','region'];

function base(map){
  const big='<rect x="-3000" y="-3000" width="7000" height="7000" fill="url(#wave)"/>';
  if(map==='city') return `${DEFS}${big}
    ${[C.outline,C.wards,C.giorgio,C.michele,C.islet].map(d=>rings(d,[16,10,5])).join('')}<path d="${C.islet}" fill="url(#blk)" stroke="#000" stroke-width="1.4"/>
    ${lbl(496,40,'The lagoon','i')}${lbl(408,214,'The basin','i')}`;
  if(map==='lagoon') return `${DEFS}${big}<path d="${L.sea}" fill="url(#sea)"/>
    ${[L.main,L.murano,L.michele,L.vignole,L.lido,L.s1,L.s2,L.s3].map(d=>rings(d,[24,14,6])).join('')}
    <path d="${L.michele}" fill="#fff" stroke="#000" stroke-width="1.6"/>${[L.vignole,L.s1,L.s2,L.s3].map(d=>`<path d="${d}" fill="#fff" stroke="#000" stroke-width="1.6"/>`).join('')}
    ${lbl(80,680,'The lagoon','i')}${lbl(850,760,'Open sea','i')}`;
  return `${DEFS}<rect x="-3000" y="-3000" width="7000" height="7000" fill="url(#sea)"/>
    ${rings(rough(SICILY,2.5,9),[20,12,5])}${rings(rough(WEST,4,12),[20,12,5])}${rings(rough(SOUTH,4,12),[20,12,5])}${WISLES.map(d=>rings(d,[12,7,3])).join('')}${ISLES.map(([d,x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r}) scale(1.5)">${rings(d,[11,7,3])}</g>`).join('')}`;
}
function lagoonRoads(){return `<g fill="none" stroke="#000" stroke-width="1.2" pointer-events="none"><path d="M232,440 C200,380 150,300 60,240 M232,440 C300,350 380,280 460,240 M60,240 L0,230 M150,300 L100,120 M300,350 L380,120"/></g>`}
function regionOver(){
  return `<path d="M560,-100 L610,0 C690,120 820,190 1000,300" stroke="#000" stroke-width="1.6" stroke-dasharray="12 4 2 4" fill="none"/>
   ${range([[20,70],[140,52],[260,66],[380,50],[500,64],[600,80]],34,30,MAINR)}
   <path d="M-300,170 C-150,160 60,150 190,168" stroke="#000" stroke-width="2.5" fill="none"/>
   ${lbl(110,250,'The mainland','r')}${lbl(260,430,'The southern sea','i')}`;
}
function render(map){
  const list=F.filter(f=>f.map===map);
  let out=base(map);
  const g=f=>{const s=stateAt(f,Y);return s?`<g class="hot" data-id="${f.id}">${f.draw(s[1])}</g>`:''};
  if(map==='city'){
    out+=list.filter(f=>LAND.includes(f.id)).map(g).join('');
    out+=`<g class="hot" data-id="canal"><path class="hl" d="${C.canal}" stroke="#fff" stroke-width="7.4" fill="none"/></g>`;
    out+=list.filter(f=>!LAND.includes(f.id)&&f.id!=='canal').map(g).join('');
    out+=distLabels.map(d=>lbl(d[1],d[2],d[3],'d')).join('')+lbl(176,285,'The island wards','d');
  } else if(map==='lagoon'){
    const first=['l-main','l-marsh'];
    out+=first.map(id=>g(list.find(f=>f.id===id))).join('');
    out+=list.filter(f=>!first.includes(f.id)).map(g).join('');
  } else {
    const first=['r-west','r-south','r-main','r-calisty','r-empire'];
    out+=first.map(id=>g(list.find(f=>f.id===id))).join('')+regionOver();
    out+=list.filter(f=>!first.includes(f.id)).map(g).join('');
  }
  $(map).innerHTML=out;
}

/* ---------- legend + scale ---------- */
const sw=i=>`<svg width="30" height="16" viewBox="0 0 30 16">${i}</svg>`;
function legend(){
  const rows=[
   [`<rect x="0" y="0" width="30" height="16" fill="none" stroke="#000" stroke-dasharray="2 2"/><rect x="4" y="4" width="22" height="8" fill="#fff" stroke="#000"/>`,'Coast and water'],
   [`<rect x="1" y="1" width="28" height="14" fill="#fff" stroke="#000"/><path d="M10 1v14M1 9h28" stroke="#000" stroke-width=".6"/>`,'City land and canals'],
   [`<rect x="1" y="3" width="28" height="10" fill="#000"/>`,'Built work'],
   [`<rect x="1" y="3" width="28" height="10" fill="url(#d25L)" stroke="#000" stroke-dasharray="4 3"/>`,'Under construction'],
   [`<path d="M1 8h15" stroke="#000" stroke-width="5"/><circle cx="18" cy="8" r="3.5" fill="#fff" stroke="#000"/><path d="M22 8h7" stroke="#000" stroke-dasharray="1 3"/>`,'Stopped or unfinished'],
   [`<path d="M1 8h28" stroke="#000" stroke-width="2" stroke-dasharray="2 4"/>`,'Planned only'],
   [`<path d="M1 8h28" stroke="#000" stroke-width="6"/><path d="M1 8h28" stroke="#fff" stroke-width="2.4" stroke-dasharray="4 4"/>`,'Railway'],
   ...(view==='region'?[
     [`<rect x="11" y="4" width="8" height="8" fill="#000"/>`,'Town'],
     [`<path d="M1 8h28" stroke="#000" stroke-width="1.4" stroke-dasharray="10 4 2 4"/>`,'Border'],
     [`<g fill="#fff" stroke="#000" stroke-linejoin="round"><path d="M2 15 L7 8 L9 9 L12 2 L14 5 L17 7 L22 15"/><path d="M12 2 Q14 8 17 12 M14 5 Q17 9 19 13" fill="none" stroke-width=".7"/></g>`,'Mountains']]
    :[[`<path d="M1 8h28" stroke="#000" stroke-width="1.4" stroke-dasharray="5 4"/>`,'Ferry route'],
     [`<rect x="1" y="1" width="28" height="14" fill="url(#hatchL)" stroke="#000"/>`,'Sunk or half-made'],
     [`<rect x="1" y="1" width="28" height="14" fill="url(#denseL)" stroke="#000"/>`,'Slums, old wards']])];
  $('legendBody').innerHTML=`<svg width="0" height="0" style="position:absolute">${DEFS.replace(/id="(\w+)"/g,'id="$1L"')}</svg>`+rows.map(r=>`<div>${sw(r[0])} ${r[1]}</div>`).join('');
  const u={city:'0 · ¼ · ½ mile',lagoon:'0 · 1 · 2 miles',region:'0 · 50 · 100 miles'}[view];
  $('scale').innerHTML=`<svg width="110" height="10" viewBox="0 0 110 10"><rect x="1" y="2" width="54" height="5" fill="#000"/><rect x="55" y="2" width="54" height="5" fill="#fff" stroke="#000"/></svg><br>${u}`;
}

/* ---------- tooltip ---------- */
const tip=$('tip'), stage=$('stage');
function showTip(id,ev){
  const f=F.find(x=>x.id===id); if(!f) return;
  const s=stateAt(f,Y)||f.st[0], ys=f.st.filter(e=>e[0]>0).map(e=>e[0]);
  const span=ys.length?ys[0]+(f.st.some(e=>e[1]===null)?'–'+f.st.find(e=>e[1]===null)[0]:''):'';
  const nm={built:'Built',building:'Under construction',stalled:'Stopped',planned:'Planned only',old:'Since gone'}[s[1]]||'';
  tip.innerHTML=`<div class="kind"><span>${f.kind}${span?' · '+span:''}</span><span>${nm}</span></div><h3>${f.name}</h3>${f.it?`<div class="it">${f.it}</div>`:''}
   ${s[2]?`<p><b>${Y}.</b> ${s[2]}</p>`:''}<p>${f.d}</p>${f.go?`<div class="go">Click to open the ${f.go} map.</div>`:''}`;
  tip.style.display='block'; place(ev);
}
function place(ev){
  const r=stage.getBoundingClientRect(); let x=ev.clientX-r.left+16, y=ev.clientY-r.top+16;
  const w=tip.offsetWidth,h=tip.offsetHeight;
  if(x+w>r.width-8) x=ev.clientX-r.left-w-16; if(y+h>r.height-8) y=Math.max(8,r.height-h-8); if(x<8) x=8;
  tip.style.left=x+'px'; tip.style.top=y+'px';
}
function unpin(){pinned=null;tip.style.display='none';document.querySelectorAll('.hot.on').forEach(n=>n.classList.remove('on'))}

/* ---------- pan and zoom ---------- */
const VB={},BD={}; ORDER.forEach(m=>{VB[m]=$(m).dataset.vb.split(' ').map(Number);BD[m]=($(m).dataset.bd||$(m).dataset.vb).split(' ').map(Number)});
const cur={}; ORDER.forEach(m=>cur[m]=[...VB[m]]);
function apply(m){$(m).setAttribute('viewBox',cur[m].join(' '))}
/* keep the view inside the map's bounds: dragging stops at the edges */
function fit(m){const r=$(m).getBoundingClientRect(),A=r.width&&r.height?r.width/r.height:1.5,v=VB[m];let w=v[2],h=v[3];
  if(w/h<A) w=h*A; else h=w/A; cur[m]=[v[0]+v[2]/2-w/2,v[1]+v[3]/2-h/2,w,h];clamp(m);apply(m)}
/* keep the view inside the map's bounds: dragging and zooming stop at the edges */
function clamp(m){const r=$(m).getBoundingClientRect(),A=r.width&&r.height?r.width/r.height:1.5,v=VB[m],b=BD[m],c=cur[m];
  c[2]=Math.min(b[2],b[3]*A,Math.max(v[2]/5,c[2]));c[3]=c[2]/A;
  c[0]=Math.min(b[0]+b[2]-c[2],Math.max(b[0],c[0]));c[1]=Math.min(b[1]+b[3]-c[3],Math.max(b[1],c[1]))}
function zoomAt(m,k,px,py){const svg=$(m),r=svg.getBoundingClientRect(),c=cur[m];
  const s=Math.min(c[2]/r.width,c[3]/r.height),ox=(r.width*s-c[2])/2,oy=(r.height*s-c[3])/2;
  const wx=c[0]-ox+(px-r.left)*s, wy=c[1]-oy+(py-r.top)*s;
  c[0]=wx-(wx-c[0])*k;c[1]=wy-(wy-c[1])*k;c[2]*=k;c[3]*=k;clamp(m);apply(m)}
stage.addEventListener('wheel',e=>{if(document.body.classList.contains('pre')||e.target.closest('.ctl'))return;e.preventDefault();zoomAt(view,e.deltaY>0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
let drag=null;
stage.addEventListener('pointerdown',e=>{if(document.body.classList.contains('pre')||e.target.closest('.ctl,.tip'))return;drag={x:e.clientX,y:e.clientY,moved:0,vb:[...cur[view]]}});
addEventListener('pointermove',e=>{
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5){drag.moved=1;$(view).classList.add('drag');const r=$(view).getBoundingClientRect(),c=cur[view],s=Math.min(c[2]/r.width,c[3]/r.height);c[0]=drag.vb[0]-dx*s;c[1]=drag.vb[1]-dy*s;clamp(view);apply(view);if(!pinned)tip.style.display='none'}return}
  if(pinned||document.body.classList.contains('pre')||e.pointerType!=='mouse')return;
  const h=e.target.closest&&e.target.closest('.hot');
  if(h&&stage.contains(h)) showTip(h.dataset.id,e); else tip.style.display='none';
});
addEventListener('pointerup',e=>{
  const d=drag;drag=null;$(view).classList.remove('drag');
  if(!d||d.moved) return;
  const h=e.target.closest&&e.target.closest('.hot');
  if(h){const f=F.find(x=>x.id===h.dataset.id); if(f&&f.go){setView(f.go);return}
    if(pinned===h.dataset.id){unpin();return}
    unpin();pinned=h.dataset.id;h.classList.add('on');showTip(pinned,e)} else unpin();
});
$('zin').onclick=()=>{const r=$(view).getBoundingClientRect();zoomAt(view,1/1.4,r.left+r.width/2,r.top+r.height/2)};
$('zout').onclick=()=>{const r=$(view).getBoundingClientRect();zoomAt(view,1.4,r.left+r.width/2,r.top+r.height/2)};
$('zre').onclick=()=>fit(view);
addEventListener('resize',()=>ORDER.forEach(fit));
requestAnimationFrame(()=>ORDER.forEach(fit));

/* ---------- timeline + dispatch ---------- */
$('years').innerHTML=YEARS.map(y=>`<button class="yb" data-y="${y}" aria-pressed="${y===Y}"><i></i><span>${y}</span></button>`).join('');
$('years').addEventListener('click',e=>{const b=e.target.closest('.yb'); if(b) setYear(+b.dataset.y)});
$('tprev').onclick=()=>{const i=YEARS.indexOf(Y);if(i>0)setYear(YEARS[i-1])};
$('tnext').onclick=()=>{const i=YEARS.indexOf(Y);if(i<YEARS.length-1)setYear(YEARS[i+1])};
addEventListener('keydown',e=>{
  if(document.body.classList.contains('pre')) return;
  const i=YEARS.indexOf(Y);
  if(e.key==='ArrowLeft'&&i>0) setYear(YEARS[i-1]); if(e.key==='ArrowRight'&&i<YEARS.length-1) setYear(YEARS[i+1]);
});
function changed(y){
  const prev=YEARS[YEARS.indexOf(y)-1]??0, seen=new Set();
  return F.filter(f=>f.st.some(e=>e[0]>prev&&e[0]<=y)).filter(f=>{const k=f.name;if(seen.has(k))return false;seen.add(k);return true})
    .map(f=>{const s=stateAt(f,y);return {f,txt:s?(s[2]||'Appears on the map.'):'Gone from the map.'}});
}
function setYear(y){
  Y=y; unpin();
  document.querySelectorAll('.yb').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.y===y));
  {const b=document.querySelector('.yb[aria-pressed=true]'),t=b.closest('.track');t.scrollLeft=b.offsetLeft-t.clientWidth/2+b.offsetWidth/2}
  {const i=YEARS.indexOf(Y);$('tprev').disabled=i===0;$('tnext').disabled=i===YEARS.length-1}
  ORDER.forEach(m=>{dirty[m]=1});render(view);dirty[view]=0;
  const n=NOTES[y], ch=changed(y);
  $('stripL').textContent=`Requenna, ${y}${y===1897?' · the present':''}`;
  $('dispatch').innerHTML=`<div class="kick" aria-hidden="true">&nbsp;</div>
    <span class="yr">${y}</span><h2>${n[0]}</h2><p>${n[1]}</p>
    ${ch.length?`<ul>${ch.map(c=>`<li><button data-go="${c.f.id}">${c.f.name}</button>. ${c.txt}</li>`).join('')}</ul>`:''}`;
}
$('dispatch').addEventListener('click',e=>{
  const b=e.target.closest('[data-go]'); if(!b) return;
  const f=F.find(x=>x.id===b.dataset.go); setView(f.map);
  setTimeout(()=>{const g=$(f.map).querySelector(`[data-id="${f.id}"]`); if(!g) return; const r=g.getBoundingClientRect();
    g.classList.add('on'); pinned=f.id; showTip(f.id,{clientX:r.left+r.width/2,clientY:r.top+r.height/2})},500);
});

/* ---------- views ---------- */
const dirty={};
function setView(v){if(dirty[v]){render(v);dirty[v]=0}
  const vi=ORDER.indexOf(v); view=v; unpin();
  ORDER.forEach((m,i)=>{const el=$(m);el.classList.toggle('off',m!==v);el.classList.toggle('in',i<vi);el.classList.toggle('out',i>vi)});
  document.querySelectorAll('.zoom button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  legend();
}
document.querySelectorAll('.zoom button').forEach(b=>b.onclick=()=>setView(b.dataset.v));
$('start').onclick=()=>{$('intro').classList.add('gone');document.body.classList.remove('pre')};
if(innerWidth<900) $('legend').open=false;

setYear(1897); legend();
}
