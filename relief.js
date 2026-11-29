/* A textured relief for each cotton study. Render only when scroll position or canvas size changes. */
(() => {
  'use strict';

  const vertexSource = `
    attribute vec2 photo;
    attribute vec3 relief;
    uniform vec2 fit;
    uniform vec2 turn;
    uniform vec2 tilt;
    uniform float imageAspect;
    uniform float shell;
    uniform float motion;
    varying vec2 uv;
    varying float light;
    void main() {
      uv = photo;
      vec3 p = vec3(2.0 * photo.x - 1.0, (1.0 - 2.0 * photo.y) / imageAspect, (relief.x-0.10)*0.88 - shell);
      vec3 n = normalize(vec3(-relief.y, -relief.z, 1.0));
      vec3 turned = vec3(p.x * turn.x + p.z * turn.y, p.y, p.z * turn.x - p.x * turn.y);
      vec3 viewed = vec3(turned.x, turned.y * tilt.x - turned.z * tilt.y,
                         turned.z * tilt.x + turned.y * tilt.y);
      vec3 normal = vec3(n.x*turn.x+n.z*turn.y, n.y, n.z*turn.x-n.x*turn.y);
      vec3 lamp = normalize(vec3(-0.57,0.48,0.80));
      float lightingDelta = dot(lamp,normal) - dot(lamp,n);
      light = 1.0 + clamp(lightingDelta,-0.5,0.5)*0.27 - shell*1.55;
      float perspective = 1.0 / (1.0 - 0.068 * motion * viewed.z);
      gl_Position = vec4(fit*vec2(viewed.x,viewed.y*imageAspect)*perspective, -viewed.z*0.20, 1.0);
    }`;

  const fragmentSource = `
    precision mediump float;
    uniform sampler2D art;
    varying vec2 uv;
    varying float light;
    void main() {
      vec4 color = texture2D(art,uv);
      if (color.a < 0.012) discard;
      gl_FragColor = vec4(color.rgb*light,color.a);
    }`;

  function pixelsOf(image,w,h) {
    const sample = document.createElement('canvas');
    sample.width = w;
    sample.height = h;
    const ctx = sample.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0,w,h);
    return ctx.getImageData(0,0,w,h).data;
  }

  // Alpha-aware triangles follow the source silhouette, holes and thin cotton stems.
  function meshFor(image,kind) {
    const aspect = image.naturalWidth / image.naturalHeight;
    const cols = kind === 'knot' ? 96 : 72, rows = Math.round(cols/aspect);
    const width = cols+1, count = width*(rows+1);
    const alpha = pixelsOf(image,width,rows+1);
    const vertices = new Float32Array(count*5), faces = [];
    for (let y=0; y<=rows; y++) for (let x=0; x<=cols; x++) {
      const index = y*width+x;
      vertices[5*index] = x/cols;
      vertices[5*index+1] = y/rows;
      if (!x || !y) continue;
      const a = index-width-1, b = a+1, c = index-1;
      if (Math.max(alpha[4*a+3],alpha[4*b+3],alpha[4*c+3],alpha[4*index+3]) < 1) continue;
      faces.push(a,c,b,b,c,index);
    }
    function sculpt(map) {
      const heights = pixelsOf(map,width,rows+1);
      const at = (x,y) => heights[4*(y*width+x)]*(1.25/255)-0.55;
      for (let y=0; y<=rows; y++) for (let x=0; x<=cols; x++) {
        const i = 5*(y*width+x);
        vertices[i+2] = at(x,y);
        vertices[i+3] = (at(Math.min(cols,x+1),y)-at(Math.max(0,x-1),y))*(cols*0.25);
        vertices[i+4] = (at(x,Math.max(0,y-1))-at(x,Math.min(rows,y+1)))*(rows*aspect*0.25);
      }
    }
    return {vertices,indices:new Uint16Array(faces),sculpt,aspect};
  }

  function mount(canvas,image,kind) {
    if (kind !== 'knot' && kind !== 'boll') throw new TypeError('Unknown cotton artwork');
    if (!image.complete || !image.naturalWidth) throw new Error('Load the cotton artwork before mounting');
    const gl = canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
    if (!gl || gl.isContextLost()) throw new Error('WebGL unavailable');
    const resources = [];
    let active = true, progress = 0, previous = -1, ready = false;
    let viewportW = 0, viewportH = 0, resizeFrame = 0, sizeChanged = true;
    function destroy() {
      if (!active) return;
      active = false;
      cancelAnimationFrame(resizeFrame);
      for (let i=resources.length-1;i>=0;i--) resources[i]();
    }
    function fail(event) {
      event?.preventDefault?.();
      if (!active) return;
      destroy();
      canvas.dispatchEvent(new Event('relieflost',{bubbles:true}));
    }
    function shader(type,source) {
      const sh = gl.createShader(type);
      resources.push(()=>gl.deleteShader(sh));
      gl.shaderSource(sh,source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      return sh;
    }
    function buffer(target,array) {
      const b = gl.createBuffer();
      resources.push(()=>gl.deleteBuffer(b));
      gl.bindBuffer(target,b);
      gl.bufferData(target,array,gl.STATIC_DRAW);
      return b;
    }
    try {
      const program = gl.createProgram();
      resources.push(()=>gl.deleteProgram(program));
      gl.attachShader(program,shader(gl.VERTEX_SHADER,vertexSource));
      gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragmentSource));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      const mesh = meshFor(image,kind);
      const vertices = buffer(gl.ARRAY_BUFFER,mesh.vertices);
      buffer(gl.ELEMENT_ARRAY_BUFFER,mesh.indices);
      const texture = gl.createTexture();
      resources.push(()=>gl.deleteTexture(texture));
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.useProgram(program);
      for (const [name,size,offset] of [['photo',2,0],['relief',3,8]]) {
        const loc = gl.getAttribLocation(program,name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc,size,gl.FLOAT,false,20,offset);
      }
      const uniforms = Object.fromEntries(['fit','turn','tilt','imageAspect','motion','shell','art'].map(name=>[name,gl.getUniformLocation(program,name)]));
      gl.uniform1i(uniforms.art,0);
      gl.uniform1f(uniforms.imageAspect,mesh.aspect);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0,0,0,0);

      function render(value=progress) {
        if (!active) return;
        progress = Math.max(0,Math.min(1,Number(value)||0));
        // clientWidth/clientHeight retain local dimensions when the parent stage itself is transformed.
        const dpr = Math.min(window.devicePixelRatio||1,1.65);
        const w = sizeChanged ? Math.round(canvas.clientWidth*dpr) : viewportW;
        const h = sizeChanged ? Math.round(canvas.clientHeight*dpr) : viewportH;
        if (!w || !h) return;
        sizeChanged = false;
        if (w===viewportW && h===viewportH && progress===previous) return;
        previous = progress;
        if (viewportW!==w || viewportH!==h) {
          canvas.width = viewportW = w;
          canvas.height = viewportH = h;
          gl.viewport(0,0,w,h);
        }
        const amount = ready ? progress*progress*(3-2*progress) : 0;
        const yaw = (kind==='knot' ? 0.42 : -0.46)*amount;
        const pitch = (kind==='knot' ? -0.071 : 0.08)*amount + 0.035*Math.sin(Math.PI*amount);
        const aspect = w/h;
        const breathingRoom = 1 - 0.022*amount;
        gl.uniform2f(uniforms.fit,Math.min(1,mesh.aspect/aspect)*breathingRoom,Math.min(1,aspect/mesh.aspect)*breathingRoom);
        gl.uniform2f(uniforms.turn,Math.cos(yaw),Math.sin(yaw));
        gl.uniform2f(uniforms.tilt,Math.cos(pitch),Math.sin(pitch));
        gl.uniform1f(uniforms.motion,amount);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        // Narrow, darker rear surfaces fill the newly exposed thickness at turns.
        const shells = kind==='knot' ? 2 : 1;
        const deepest = kind==='knot' ? 0.073 : 0.040;
        const passes = amount > 0.06 ? shells : 0;
        for (let i=passes;i>=0;i--) {
          gl.uniform1f(uniforms.shell,deepest*i/shells*Math.min(1,amount*4));
          gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
        }
      }
      const map = new Image();
      map.onload = () => {
        if (!active) return;
        try {
          mesh.sculpt(map);
          gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
          gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW);
          ready = true;
          previous = -1;
          render();
        } catch { fail(); }
      };
      map.onerror = fail;
      resources.push(()=>{map.onload = map.onerror = null;});
      map.src = new URL('relief-'+kind+'.png',image.currentSrc || image.src).href;
      const resized = () => {
        sizeChanged = true;
        if (!resizeFrame) resizeFrame = requestAnimationFrame(()=>{resizeFrame=0; render();});
      };
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(resized);
        ro.observe(canvas);
        resources.push(()=>ro.disconnect());
      } else {
        window.addEventListener('resize',resized);
        resources.push(()=>window.removeEventListener('resize',resized));
      }
      canvas.addEventListener('webglcontextlost',fail);
      resources.push(()=>canvas.removeEventListener('webglcontextlost',fail));
      render(0);
      return {render,destroy};
    } catch (error) { destroy(); throw error; }
  }
  window.NovalynkRelief = {mount};
})();
