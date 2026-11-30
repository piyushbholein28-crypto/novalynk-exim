/* Original catalogue photograph projected onto a shallow, silhouette-clipped relief.
   Coordinates trace the supplied 3:2 photographs in tenths of a 540 x 360 reference pixel. */
(() => {
  'use strict';
  const contours = {"bath":[877,1456,843,1453,826,1447,797,1424,698,1382,655,1317,626,1219,626,1091,656,992,715,884,786,815,926,715,1145,664,1242,654,1655,638,1896,607,2166,550,2362,526,2595,522,2814,538,2980,501,3096,481,3146,477,3324,443,3599,413,3780,406,4011,426,4073,445,4194,492,4323,577,4374,628,4427,700,4487,806,4534,968,4545,1150,4554,1200,4535,1282,4519,1329,4508,1342,4496,1376,4485,1388,4453,1404,4415,1439,4401,1446,4398,1488,4423,1584,4453,1884,4494,2212,4547,2515,4551,2563,4596,2837,4604,2919,4654,3199,4689,3341,4689,3389,4619,3379,4485,3384,4301,3399,4024,3401,3875,3383,3586,3312,3539,3295,3324,3239,3122,3209,2978,3209,2942,3215,2825,3243,2665,3292,2600,3304,2517,3304,2450,3295,2196,3221,2143,3213,2035,3214,1887,3239,1715,3299,1600,3329,1444,3332,1234,3313,1154,3298,1073,3291,953,3292,755,3304,670,3322,621,3339,617,3305,625,3220,661,3022,691,2896,734,2618,732,2567,778,2344,795,2225,827,2076,904,1615,916,1467],"hand":[1919,1439,1908,1392,1877,1328,1861,1265,1856,1203,1831,1155,1831,1139,1870,1014,1952,837,2007,760,2027,712,2065,680,2190,543,2254,488,2336,428,2396,398,2422,376,2500,343,2560,310,2610,296,2639,278,2673,265,2762,248,2901,247,3003,284,3044,312,3080,347,3148,392,3198,435,3241,461,3287,509,3306,537,3389,620,3428,651,3757,972,3878,1082,3945,1172,3998,1211,4031,1268,4075,1294,4086,1306,4105,1354,4126,1379,4237,1499,4319,1579,4357,1633,4430,1701,4456,1746,4498,1799,4615,1923,4671,1991,4702,2039,4689,2150,4623,2276,4554,2385,4363,2645,4226,2811,4202,2854,4013,3041,3962,3074,3893,3135,3858,3151,3820,3159,3767,3162,3697,3157,3568,3125,3552,3120,3538,3107,3513,3074,3417,3043,3386,3039,3305,3007,3278,2960,3240,2926,3196,2876,3109,2801,3001,2678,2846,2533,2817,2492,2772,2459,2772,2448,2787,2456,2778,2515,2751,2579,2724,2693,2691,2749,2682,2781,2648,2822,2579,2882,2523,2952,2423,3062,2392,3107,2327,3131,2284,3166,2221,3177,2122,3183,2073,3190,2057,3190,2006,3170,1940,3176,1875,3188,1828,3215,1812,3217,1591,3232,1539,3231,1470,3224,1428,3186,1219,3122,1118,3103,1052,3081,932,3054,874,3053,856,3047,809,2999,772,2968,692,2859,654,2781,639,2730,598,2657,568,2561,558,2497,536,2284,548,2232,549,2146,577,2012,601,1968,622,1905,649,1862,676,1802,727,1732,750,1693,820,1629,861,1585,980,1500,1026,1488,1054,1470,1114,1447,1281,1413,1393,1399,1680,1398,1775,1410,1893,1438],"face":[782,1452,765,1432,707,1424,665,1372,649,1290,665,1161,694,1062,760,980,815,941,861,919,911,904,981,890,1074,861,1463,780,1528,778,1575,767,1624,764,1770,730,1818,733,1865,746,2012,760,2044,778,2060,781,2158,790,2190,787,2224,775,2273,771,2357,790,2422,785,2550,785,2959,811,3105,838,3185,861,3200,874,3232,921,3246,933,3275,1001,3275,1076,3248,1171,3283,1185,3404,1199,3502,1235,3590,1288,3711,1350,3737,1375,3759,1409,3805,1437,3840,1441,3877,1436,3961,1444,4006,1464,4195,1524,4290,1563,4366,1602,4484,1672,4527,1703,4554,1749,4593,1781,4645,1850,4682,1889,4706,1929,4706,1953,4664,1942,4591,1938,4538,1951,4426,1993,4382,2015,4242,2064,4103,2152,3934,2248,3786,2362,3712,2431,3479,2625,3443,2661,3349,2734,3177,2884,2990,3032,2759,3196,2645,3271,2583,3302,2560,3326,2500,3409,2379,3276,2342,3244,2218,3095,2191,3053,2094,2942,2018,2836,1984,2801,1958,2759,1708,2442,1641,2350,1567,2263,1542,2240,1500,2210,1465,2200,1424,2163,1392,2147,1313,2125,1223,2088,1147,2065,979,2065,748,2039,697,2030,627,1994,599,1931,580,1850,576,1747,599,1658,644,1543,703,1474],"kitchen":[87,3434,91,3407,79,3356,96,3189,118,3073,130,2923,145,2824,166,2776,177,2711,186,2597,195,2549,195,2484,265,1994,283,1945,297,1936,327,1923,396,1914,458,1890,587,1852,713,1804,892,1757,956,1730,1156,1697,1205,1680,1302,1671,1399,1670,1464,1656,1610,1660,1793,1645,1843,1628,1958,1615,2006,1599,2039,1597,2070,1586,2098,1569,2098,1515,2115,1462,2144,1387,2149,1356,2176,1313,2320,1196,2464,1140,2509,1112,2593,1085,2723,926,2804,844,2873,796,2917,774,3047,727,3230,719,3330,731,3357,759,3368,783,3393,811,3422,795,3441,771,3480,643,3558,490,3599,399,3633,256,3681,202,3712,183,3792,149,3842,136,3930,141,3982,134,4051,147,4137,144,4170,155,4220,161,4288,158,4338,167,4424,166,4475,179,4510,181,4574,169,4623,181,4704,172,4755,174,4841,165,4893,167,4979,159,5031,165,5148,161,5246,141,5266,141,5278,159,5290,200,5275,265,5280,331,5271,363,5265,447,5220,625,5190,719,5088,958,4843,1429,4674,1706,4645,1767,4576,1879,4471,2020,4406,2072,4350,2145,4276,2223,4240,2241,4219,2243,4148,2197,4085,2170,4042,2140,4008,2131,3930,2097,3888,2069,3779,2033,3739,2004,3629,1967,3587,1936,3540,1923,3465,1890,3423,1862,3317,1818,3277,1790,3149,1732,3108,1700,3060,1678,3043,1674,2988,1685,2963,1697,2961,1765,2950,1800,2949,1851,2930,1903,2942,1956,2949,2060,2934,2170,2870,2341,2828,2397,2775,2498,2761,2508,2720,2519,2662,2592,2540,2709,2486,2745,2400,2817,2139,3015,2011,3120,1979,3161,1943,3193,1914,3233,1867,3280,1852,3290,1805,3316,1775,3327,1606,3351,1537,3345,1435,3356,1314,3357,1247,3372,1129,3379,1064,3401,997,3397,881,3419,783,3419,719,3437,654,3430,604,3432,538,3451,454,3433,355,3447,304,3434,240,3432,188,3447,171,3447,121,3444],"white":[2931,516,2995,515,3039,526,3076,564,3129,581,3146,604,3159,606,3181,629,3271,669,3289,671,3306,684,3323,687,3326,699,3336,709,3429,746,3504,801,3544,861,3570,925,3570,955,3580,970,3580,1045,3585,1065,3581,1149,3676,1189,3744,1206,3771,1234,3831,1269,3849,1271,3866,1289,3909,1311,3949,1341,3976,1369,4003,1382,4039,1436,4041,1459,4089,1546,4100,1585,4100,1635,4116,1659,4209,1691,4236,1709,4259,1711,4306,1739,4324,1741,4351,1759,4389,1771,4406,1789,4444,1801,4466,1819,4489,1826,4506,1844,4544,1861,4571,1889,4589,1891,4602,1908,4654,1946,4666,1969,4699,2001,4711,2029,4729,2046,4731,2064,4749,2086,4784,2171,4795,2235,4790,2280,4800,2305,4800,2355,4810,2385,4810,2535,4800,2555,4800,2650,4784,2694,4771,2711,4766,2735,4769,2749,4751,2771,4739,2804,4719,2824,4699,2839,4646,2851,4630,2865,4575,2860,4555,2865,4535,2860,4500,2870,4485,2861,4419,2878,4395,2875,4375,2890,4340,2895,4266,2898,4245,2886,4215,2899,4200,2891,4185,2899,4170,2891,4155,2899,4140,2891,4129,2899,4095,2905,4046,2902,4011,2911,3970,2934,3960,2931,3935,2935,3915,2925,3850,2945,3775,2940,3755,2945,3741,2942,3729,2948,3720,2946,3709,2953,3695,2946,3680,2955,3640,2950,3610,2959,3595,2955,3556,2957,3544,2969,3515,2970,3475,2985,3449,2977,3406,2977,3370,2985,3345,2985,3330,2976,3280,2985,3230,2981,3210,2990,3181,2991,3174,2999,3161,2997,3125,3015,3105,3005,3085,3005,3065,3015,3035,3010,3015,3019,2975,3015,2965,3025,2951,3024,2940,3016,2925,3024,2906,3017,2860,3040,2830,3035,2807,3038,2809,3025,2805,3021,2786,3026,2769,3044,2725,3035,2701,3041,2689,3053,2680,3051,2654,3058,2640,3055,2629,3063,2605,3060,2590,3050,2545,3065,2505,3060,2490,3064,2475,3056,2468,3073,2445,3075,2395,3060,2380,3079,2364,3072,2341,3072,2325,3080,2290,3084,2261,3081,2230,3099,2170,3095,2149,3103,2091,3102,2075,3120,2035,3115,2024,3124,2010,3121,1985,3129,1975,3120,1961,3123,1940,3116,1925,3125,1896,3126,1884,3138,1869,3122,1845,3135,1794,3138,1776,3122,1764,3139,1744,3149,1726,3142,1710,3150,1691,3146,1680,3154,1660,3150,1645,3160,1615,3156,1590,3175,1560,3179,1545,3175,1506,3178,1491,3172,1481,3178,1466,3172,1454,3183,1415,3175,1385,3185,1350,3170,1326,3174,1314,3161,1296,3159,1264,3126,1241,3119,1224,3101,1201,3099,1174,3072,1161,3074,1144,3051,1121,3054,1106,3039,1099,3016,1071,3019,1048,2992,1021,2989,1009,2971,977,2963,974,2952,956,2949,926,2924,918,2907,905,2914,889,2901,871,2904,844,2867,838,2878,831,2879,799,2842,789,2849,776,2849,761,2834,754,2811,741,2809,724,2792,717,2796,718,2804,706,2804,684,2776,566,2714,544,2691,521,2679,481,2639,465,2590,460,2535,470,2515,471,2491,485,2465,481,2446,496,2416,543,2366,521,2329,514,2291,486,2239,470,2175,475,2110,485,2085,475,2060,475,1995,481,1946,504,1924,519,1899,521,1881,534,1869,536,1851,626,1786,676,1761,805,1720,885,1715,905,1705,1020,1700,1060,1690,1090,1695,1125,1686,1140,1690,1174,1679,1199,1649,1200,1625,1192,1609,1194,1596,1161,1554,1159,1526,1150,1515,1150,1485,1140,1465,1145,1440,1141,1425,1150,1405,1151,1376,1160,1365,1165,1305,1184,1279,1186,1261,1201,1246,1224,1239,1281,1191,1294,1189,1311,1171,1354,1169,1380,1150,1445,1155,1465,1150,1570,1150,1590,1155,1604,1149,1608,1144,1605,1115,1611,1046,1621,1021,1665,980,1659,956,1641,934,1639,916,1621,884,1620,850,1635,820,1635,790,1646,751,1696,696,1726,676,1786,656,1845,646,1859,649,1880,635,1895,635,1915,645,1940,645,2005,630,2045,635,2065,630,2150,630,2260,620,2285,610,2335,606,2350,610,2370,600,2425,600,2455,585,2470,589,2550,580,2570,570,2595,570,2620,561,2640,565,2680,550,2720,545,2765,550,2790,540,2819,539,2855,520]};
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const gauss = n => Math.exp(-n*n);
  function smooth(a,b,v) {
    const t = clamp((v-a)/(b-a),0,1);
    return t*t*(3-2*t);
  }
  const mix = (a,b,t) => a+(b-a)*t;

  // Only the visible layers are assigned depth: overhanging bath hem, cylindrical rolls,
  // folded face cloths and the diagonally twisted kitchen cloth. No invented back or set.
  const depths = {
    bath(x,y) {
      const round = -.08 + .24*gauss((y-(.266-.09*(x-.5)))/.108);
      const ridge = gauss((x-(.55-.24*(y-.43)))/.062) - .74*gauss((x-(.49-.24*(y-.43)))/.049);
      const front = .080 + .12*(y-.43) + .115*ridge + .055*gauss((x-.63)/.055);
      return mix(round,front,smooth(.326,.423,y+.032*(x-.5)));
    },
    hand(x,y) {
      const vx=x-.47,vy=(y-.226)*.667;
      const radius=(vy-vx)*.707, along=(vx+vy)*.707;
      const cylinder=.145*gauss(radius/.129)-.30*along+.060*gauss(along/.105);
      const left=.035+.19*gauss((x-.382)/.149)*gauss((y-.654)/.227)+.097*gauss((y-.599)/.24);
      return mix(left,cylinder,smooth(-.027,.028,x-(.366+.67*(y-.39))));
    },
    face(x,y) {
      const layers=.037+.16*gauss((y-.311)/.086)+.065*gauss((y-.488)/.076)-.039*gauss((x-.527)/.049);
      const crest=.085*gauss((x-(.709-.82*(y-.39)))/.078)-.047*gauss((x-(.805-.85*(y-.40)))/.059);
      const drape=.025+.245*(y-.31)+crest;
      return mix(layers,drape,smooth(.526,.625,y)+ (1-smooth(.526,.625,y))*smooth(.497,.667,x));
    },
    white(x,y) {
      const middleLine=.393-.083*(x-.405), bottomLine=.604-.133*(x-.355);
      const crown=-.064+.077*gauss((y-.239)/.125)+.121*smooth(.180,.351,y)
                  +.026*gauss((x-.406)/.091);
      const handFold=.014+.123*smooth(middleLine-.017,bottomLine-.023,y)
                     +.044*gauss((x-.360)/.108);
      const bathFold=.061+.175*smooth(bottomLine-.026,.844,y)
                     +.044*gauss((x-.281)/.129);
      const upper=mix(crown,handFold,smooth(middleLine-.021,middleLine+.019,y));
      return mix(upper,bathFold,smooth(bottomLine-.023,bottomLine+.025,y))-.046*(x-.5);
    },
    kitchen(x,y) {
      const ridge=.455+.061*Math.sin(5.5*(y-.32));
      const twist=.199*gauss((x-ridge)/.082)*gauss((y-.50)/.285)
                 -.073*gauss((x-ridge-.075)/.046)*gauss((y-.42)/.205);
      return -.12*(x-.5)+.12*(y-.5)+twist+.045*gauss((x-(.72-.40*y))/.046);
    }
  };

  function clipPhotograph(image,key) {
    const cut=document.createElement('canvas');
    cut.width=image.naturalWidth;cut.height=image.naturalHeight;
    const ctx=cut.getContext('2d');
    if (!ctx) throw new Error('Photo texture unavailable');
    const p=contours[key],sx=cut.width/5400,sy=cut.height/3600;
    ctx.beginPath();
    ctx.moveTo(p[0]*sx,p[1]*sy);
    for(let k=2;k<p.length;k+=2) ctx.lineTo(p[k]*sx,p[k+1]*sy);
    ctx.closePath();ctx.clip();
    ctx.drawImage(image,0,0);
    return cut;
  }

  const vs = `
    attribute vec2 uv;
    attribute float relief;
    uniform vec2 fit;
    uniform vec2 yaw;
    uniform vec2 pitch;
    uniform float aspect;
    uniform float strength;
    varying vec2 tex;
    void main(){
      tex = uv;
      vec3 p=vec3(uv.x*2.0-1.0,(1.0-uv.y*2.0)/aspect,relief-0.095);
      vec3 q=vec3(p.x*yaw.x+p.z*yaw.y,p.y,p.z*yaw.x-p.x*yaw.y);
      vec3 rotated=vec3(q.x,q.y*pitch.x-q.z*pitch.y,q.z*pitch.x+q.y*pitch.y);
      float perspective=1.0/(1.0-0.071*strength*rotated.z);
      gl_Position=vec4(fit*vec2(rotated.x,rotated.y*aspect)*perspective,-rotated.z*.14,1.0);
    }`;
  const fs = `
    precision mediump float;
    uniform sampler2D original;
    varying vec2 tex;
    void main(){
      vec4 color=texture2D(original,tex);
      if(color.a<0.007) discard;
      gl_FragColor=color;
    }`;

  function makeGrid(key) {
    const cols=76,rows=50, vertices=new Float32Array((cols+1)*(rows+1)*3);
    const indices=new Uint16Array(cols*rows*6);
    let v=0,k=0;
    for(let row=0;row<=rows;row++) for(let col=0;col<=cols;col++) {
      const x=col/cols,y=row/rows;
      vertices[v++]=x;vertices[v++]=y;vertices[v++]=depths[key](x,y);
      if(!col||!row) continue;
      const d=row*(cols+1)+col,b=d-cols-1,a=b-1,c=d-1;
      indices.set([a,c,b,b,c,d],k);k+=6;
    }
    return {vertices,indices};
  }

  function mount(canvas,image,key) {
    if(!Object.hasOwn(contours,key)) throw new TypeError('Unknown photograph');
    if(!image.complete || !image.naturalWidth) throw new Error('Decode the photograph before mounting');
    const aspect=image.naturalWidth/image.naturalHeight;
    if(Math.abs(aspect-1.5)>.012) throw new Error('The photograph has a different crop');
    const cut=clipPhotograph(image,key);
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
    if(!gl || gl.isContextLost()) throw new Error('Photo relief unavailable');
    let active=true,resizeFrame=0,lastX=Infinity,lastY=Infinity,lastW=0,lastH=0,x=0,y=0;
    const free=[];
    function destroy(){
      if(!active) return;
      active=false;
      cancelAnimationFrame(resizeFrame);
      for(let i=free.length-1;i>=0;i--) free[i]();
    }
    function lost(e){
      e.preventDefault();
      if(!active) return;
      destroy();
      canvas.dispatchEvent(new Event('photorelieflost',{bubbles:true}));
    }
    function shader(type,text){
      const sh=gl.createShader(type);
      free.push(()=>gl.deleteShader(sh));
      gl.shaderSource(sh,text);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      return sh;
    }
    try {
      const program=gl.createProgram();
      free.push(()=>gl.deleteProgram(program));
      gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));
      gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      const mesh=makeGrid(key);
      for(const [target,data] of [[gl.ARRAY_BUFFER,mesh.vertices],[gl.ELEMENT_ARRAY_BUFFER,mesh.indices]]) {
        const b=gl.createBuffer();free.push(()=>gl.deleteBuffer(b));
        gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW);
      }
      for(const [name,size,offset] of [['uv',2,0],['relief',1,8]]) {
        const a=gl.getAttribLocation(program,name);
        gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,12,offset);
      }
      const t=gl.createTexture();
      free.push(()=>gl.deleteTexture(t));
      gl.bindTexture(gl.TEXTURE_2D,t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cut);
      for(const attr of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,attr,gl.LINEAR);
      for(const attr of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,attr,gl.CLAMP_TO_EDGE);
      const u=Object.fromEntries(['fit','yaw','pitch','aspect','strength','original'].map(n=>[n,gl.getUniformLocation(program,n)]));
      gl.uniform1i(u.original,0);
      gl.uniform1f(u.aspect,aspect);
      gl.clearColor(0,0,0,0);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      function render(nextX=x,nextY=y) {
        if(!active) return;
        x=clamp(Number(nextX)||0,-1,1);y=clamp(Number(nextY)||0,-1,1);
        const dpr=Math.min(window.devicePixelRatio||1,2);
        const w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
        if(!w||!h || x===lastX&&y===lastY&&w===lastW&&h===lastH) return;
        if(w!==lastW||h!==lastH) {
          canvas.width=lastW=w;canvas.height=lastH=h;gl.viewport(0,0,w,h);
        }
        lastX=x;lastY=y;
        const yaw=x*.177,pitch=-y*.119;
        gl.uniform2f(u.yaw,Math.cos(yaw),Math.sin(yaw));gl.uniform2f(u.pitch,Math.cos(pitch),Math.sin(pitch));
        gl.uniform1f(u.strength,Math.max(Math.abs(x),Math.abs(y)));
        const frameAspect=w/h;
        gl.uniform2f(u.fit,Math.min(1,aspect/frameAspect),Math.min(1,frameAspect/aspect));
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
      }
      function resized(){
        if(!resizeFrame) resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;render();});
      }
      if(typeof ResizeObserver!=='undefined'){
        const observer=new ResizeObserver(resized);observer.observe(canvas);free.push(()=>observer.disconnect());
      } else {window.addEventListener('resize',resized);free.push(()=>window.removeEventListener('resize',resized));}
      canvas.addEventListener('webglcontextlost',lost);free.push(()=>canvas.removeEventListener('webglcontextlost',lost));
      render(0,0);
      return {render,destroy};
    } catch(error){destroy();throw error;}
  }
  window.NovalynkPhoto={mount};
})();

