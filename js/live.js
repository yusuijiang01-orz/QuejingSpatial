(()=>{var Vf=Object.create;var jl=Object.defineProperty;var Hf=Object.getOwnPropertyDescriptor;var Gf=Object.getOwnPropertyNames;var Wf=Object.getPrototypeOf,Xf=Object.prototype.hasOwnProperty;var oc=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var qf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Gf(e))!Xf.call(i,r)&&r!==t&&jl(i,r,{get:()=>e[r],enumerable:!(n=Hf(e,r))||n.enumerable});return i};var Ql=(i,e,t)=>(t=i!=null?Vf(Wf(i)):{},qf(e||!i||!i.__esModule?jl(t,"default",{value:i,enumerable:!0}):t,i));var eh=oc((v_,ks)=>{var F=F||{REVISION:"ALPHA"};(function(i){"use strict";var e=1192092896e-16,t=1e-37,n=256,r=512,a=1024,s=2048,o=4096,c=1,l=2,h=3,u=4,f=new Int32Array([-1,1,4,-1,4,-1,-1,-1,8,-1,-1,-1,-1,-1,-1,-1,8]),p=(function(){return function(A){return A&65280}})(),g=(function(){return function(A){return A&255}})(),m=(function(){return function(A){return f[(A&65280)>>8]}})(),x=0,d=1,_=2,y=3,v=1,b=1,S=2,E=(function(){function A(C,I){this.size=(C+7|0)&-8,typeof I>"u"?this.buffer=new ArrayBuffer(this.size):(this.buffer=I,this.size=I.length),this.u8=new Uint8Array(this.buffer),this.i32=new Int32Array(this.buffer),this.f32=new Float32Array(this.buffer),this.f64=new Float64Array(this.buffer)}return A})(),w=(function(){function A(C,I,L,R){this.type=p(L)|0,this.channel=g(L)|0,this.cols=C|0,this.rows=I|0,typeof R>"u"?this.allocate():(this.buffer=R,this.data=this.type&n?this.buffer.u8:this.type&r?this.buffer.i32:this.type&a?this.buffer.f32:this.buffer.f64)}return A.prototype.allocate=function(){delete this.data,delete this.buffer,this.buffer=new E(this.cols*m(this.type)*this.channel*this.rows),this.data=this.type&n?this.buffer.u8:this.type&r?this.buffer.i32:this.type&a?this.buffer.f32:this.buffer.f64},A.prototype.copy_to=function(C){for(var I=C.data,L=this.data,R=0,U=this.cols*this.rows*this.channel|0;R<U-4;R+=4)I[R]=L[R],I[R+1]=L[R+1],I[R+2]=L[R+2],I[R+3]=L[R+3];for(;R<U;++R)I[R]=L[R]},A.prototype.resize=function(C,I,L){typeof L>"u"&&(L=this.channel);var R=C*m(this.type)*L*I;R>this.buffer.size?(this.cols=C,this.rows=I,this.channel=L,this.allocate()):(this.cols=C,this.rows=I,this.channel=L)},A})(),M=(function(){function A(C){this.levels=C|0,this.data=new Array(C),this.pyrdown=F.imgproc.pyrdown}return A.prototype.allocate=function(C,I,L){for(var R=this.levels;--R>=0;)this.data[R]=new w(C>>R,I>>R,L)},A.prototype.build=function(C,I){typeof I>"u"&&(I=!0);var L=2,R=C,U=this.data[0];if(!I)for(var z=C.cols*C.rows;--z>=0;)U.data[z]=C.data[z];for(U=this.data[1],this.pyrdown(R,U);L<this.levels;++L)R=U,U=this.data[L],this.pyrdown(R,U)},A})(),T=(function(){function A(C,I,L,R,U){typeof C>"u"&&(C=0),typeof I>"u"&&(I=0),typeof L>"u"&&(L=0),typeof R>"u"&&(R=0),typeof U>"u"&&(U=-1),this.x=C,this.y=I,this.score=L,this.level=R,this.angle=U}return A})();i.U8_t=n,i.S32_t=r,i.F32_t=a,i.S64_t=s,i.F64_t=o,i.C1_t=c,i.C2_t=l,i.C3_t=h,i.C4_t=u,i.U8C1_t=n|c,i.U8C3_t=n|h,i.U8C4_t=n|u,i.F32C1_t=a|c,i.F32C2_t=a|l,i.S32C1_t=r|c,i.S32C2_t=r|l,i.EPSILON=e,i.FLT_MIN=t,i.COLOR_RGBA2GRAY=x,i.COLOR_RGB2GRAY=d,i.COLOR_BGRA2GRAY=_,i.COLOR_BGR2GRAY=y,i.BOX_BLUR_NOSCALE=v,i.SVD_U_T=b,i.SVD_V_T=S,i.get_data_type=p,i.get_channel=g,i.get_data_type_size=m,i.data_t=E,i.matrix_t=w,i.pyramid_t=M,i.keypoint_t=T})(F);(function(i){"use strict";var e=(function(){var t=(function(){function s(o){this.next=null,this.data=new F.data_t(o),this.size=this.data.size,this.buffer=this.data.buffer,this.u8=this.data.u8,this.i32=this.data.i32,this.f32=this.data.f32,this.f64=this.data.f64}return s.prototype.resize=function(o){delete this.data,this.data=new F.data_t(o),this.size=this.data.size,this.buffer=this.data.buffer,this.u8=this.data.u8,this.i32=this.data.i32,this.f32=this.data.f32,this.f64=this.data.f64},s})(),n,r,a=0;return{allocate:function(s,o){n=r=new t(o);for(var c=0;c<s;++c){var l=new t(o);r=r.next=l,a++}},get_buffer:function(s){var o=n;return n=n.next,a--,s>o.size&&o.resize(s),o},put_buffer:function(s){r=r.next=s,a++}}})();i.cache=e,e.allocate(30,640*4)})(F);(function(i){"use strict";var e=(function(){var t=new Int32Array(96);return{get_gaussian_kernel:function(n,r,a,s){var o=0,c=0,l=0,h=0,u=0,f=0,p=F.cache.get_buffer(n<<2),g=p.f32;if((n&1)==1&&n<=7&&r<=0)switch(n>>1){case 0:g[0]=1,f=1;break;case 1:g[0]=.25,g[1]=.5,g[2]=.25,f=1;break;case 2:g[0]=.0625,g[1]=.25,g[2]=.375,g[3]=.25,g[4]=.0625,f=1;break;case 3:g[0]=.03125,g[1]=.109375,g[2]=.21875,g[3]=.28125,g[4]=.21875,g[5]=.109375,g[6]=.03125,f=1;break}else for(h=r>0?r:((n-1)*.5-1)*.3+.8,u=-.5/(h*h);o<n;++o)c=o-(n-1)*.5,l=Math.exp(u*c*c),g[o]=l,f+=l;if(s&F.U8_t)for(f=256/f,o=0;o<n;++o)a[o]=g[o]*f+.5|0;else for(f=1/f,o=0;o<n;++o)a[o]=g[o]*f;F.cache.put_buffer(p)},perspective_4point_transform:function(n,r,a,s,o,c,l,h,u,f,p,g,m,x,d,_,y){var v=r,b=f,S=l,E=v*b*S,w=d,M=v*w,T=b*M,A=p,C=v*A,I=c,L=a,R=x,U=L*R,z=U*I,B=R*I*A,H=R*S,$=R*A,K=b*S,te=w*b,J=w*I,Z=A*I,re=1/(H-$-K+te-J+Z),Y=v*R,q=L*I,ce=S*v,se=w*ce,he=L*b,ge=U*A,Xe=L*A*I,O=S*w*b,Fe=w*L,Ue=-(T-E+C*I-I*M-U*b+z-B+H*b)*re,Ee=(E-T-Y*S+Y*A+z-b*q+J*b-B)*re,ve=v,Ge=(-A*M+se+he*S-U*S+ge-Xe+J*A-O)*re,ye=(-se+ce*A-Fe*b+ge-Xe+Fe*I+O-H*A)*re,Oe=L,rt=(-C+ce+he-q+$-H-te+J)*re,Qe=(-M+C+U-he+J-Z-H+K)*re;v=s,b=g,S=u,E=v*b*S,w=y,M=v*w,T=b*M,A=m,C=v*A,I=h,L=o,R=_,U=L*R,z=U*I,B=R*I*A,H=R*S,$=R*A,K=b*S,te=w*b,J=w*I,Z=A*I,re=1/(H-$-K+te-J+Z),Y=v*R,q=L*I,ce=S*v,se=w*ce,he=L*b,ge=U*A,Xe=L*A*I,O=S*w*b,Fe=w*L;var N=-(T-E+C*I-I*M-U*b+z-B+H*b)*re,P=(E-T-Y*S+Y*A+z-b*q+J*b-B)*re,W=v,ie=(-A*M+se+he*S-U*S+ge-Xe+J*A-O)*re,oe=(-se+ce*A-Fe*b+ge-Xe+Fe*I+O-H*A)*re,ne=L,Ae=(-C+ce+he-q+$-H-te+J)*re,de=(-M+C+U-he+J-Z-H+K)*re;b=ye-Qe*Oe,S=Ue*ye,E=Ue*Oe,M=Ge*Ee,T=ve*Ge,C=Ee*rt;var Ie=ve*rt;R=1/(S-E*Qe-M+T*Qe+C*Oe-Ie*ye),z=-Ge+Oe*rt;var we=-Ge*Qe+ye*rt;Z=-Ee+ve*Qe;var fe=Ue-Ie;q=Ue*Qe-C,ce=-Ee*Oe+ve*ye;var _e=E-T,Le=S-M;Xe=b*R;var Te=Z*R,xe=ce*R,Ne=n.data;Ne[0]=N*Xe+P*(z*R)-W*(we*R),Ne[1]=N*Te+P*(fe*R)-W*(q*R),Ne[2]=-N*xe-P*(_e*R)+W*(Le*R),Ne[3]=ie*Xe+oe*(z*R)-ne*(we*R),Ne[4]=ie*Te+oe*(fe*R)-ne*(q*R),Ne[5]=-ie*xe-oe*(_e*R)+ne*(Le*R),Ne[6]=Ae*Xe+de*(z*R)-we*R,Ne[7]=Ae*Te+de*(fe*R)-q*R,Ne[8]=-Ae*xe-de*(_e*R)+Le*R},qsort:function(n,r,a,s){var o=7,c,l,h,u,f=0,p=0,g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=t;if(!(a-r+1<=1))for(L[0]=r,L[1]=a;f>=0;)for(p=L[f<<1],g=L[(f<<1)+1],f--;;)if(x=g-p+1,x<=o){for(_=p+1;_<=g;_++)for(y=_;y>p&&s(n[y],n[y-1]);y--)c=n[y],n[y]=n[y-1],n[y-1]=c;break}else{for(I=0,b=p,E=g,M=p+(x>>1),x>40&&(v=x>>3,T=p,A=p+v,C=p+(v<<1),l=n[T],h=n[A],u=n[C],p=s(l,h)?s(h,u)?A:s(l,u)?C:T:s(u,h)?A:s(l,u)?T:C,T=M-v,A=M,C=M+v,l=n[T],h=n[A],u=n[C],M=s(l,h)?s(h,u)?A:s(l,u)?C:T:s(u,h)?A:s(l,u)?T:C,T=g-(v<<1),A=g-v,C=g,l=n[T],h=n[A],u=n[C],g=s(l,h)?s(h,u)?A:s(l,u)?C:T:s(u,h)?A:s(l,u)?T:C),T=p,A=M,C=g,l=n[T],h=n[A],u=n[C],M=s(l,h)?s(h,u)?A:s(l,u)?C:T:s(u,h)?A:s(l,u)?T:C,M!=b&&(c=n[M],n[M]=n[b],n[b]=c,M=b),p=S=b+1,g=w=E,l=n[M];;){for(;p<=g&&!s(l,n[p]);)s(n[p],l)||(p>S&&(c=n[S],n[S]=n[p],n[p]=c),I=1,S++),p++;for(;p<=g&&!s(n[g],l);)s(l,n[g])||(g<w&&(c=n[w],n[w]=n[g],n[g]=c),I=1,w--),g--;if(p>g)break;c=n[p],n[p]=n[g],n[g]=c,I=1,p++,g--}if(I==0){for(p=b,g=E,_=p+1;_<=g;_++)for(y=_;y>p&&s(n[y],n[y-1]);y--)c=n[y],n[y]=n[y-1],n[y-1]=c;break}for(x=Math.min(S-b,p-S),d=p-x|0,m=0;m<x;++m,++d)c=n[b+m],n[b+m]=n[d],n[d]=c;for(x=Math.min(E-w,w-g),d=E-x+1|0,m=0;m<x;++m,++d)c=n[p+m],n[p+m]=n[d],n[d]=c;if(x=p-S,d=w-g,x>1)d>1?x>d?(++f,L[f<<1]=b,L[(f<<1)+1]=b+x-1,p=E-d+1,g=E):(++f,L[f<<1]=E-d+1,L[(f<<1)+1]=E,p=b,g=b+x-1):(p=b,g=b+x-1);else if(d>1)p=E-d+1,g=E;else break}},median:function(n,r,a){for(var s,o=0,c=0,l=0,h=r+a>>1;;){if(a<=r)return n[h];if(a==r+1)return n[r]>n[a]&&(s=n[r],n[r]=n[a],n[a]=s),n[h];for(o=r+a>>1,n[o]>n[a]&&(s=n[o],n[o]=n[a],n[a]=s),n[r]>n[a]&&(s=n[r],n[r]=n[a],n[a]=s),n[o]>n[r]&&(s=n[o],n[o]=n[r],n[r]=s),c=r+1,s=n[o],n[o]=n[c],n[c]=s,l=a;;){do++c;while(n[r]>n[c]);do--l;while(n[l]>n[r]);if(l<c)break;s=n[c],n[c]=n[l],n[l]=s}s=n[r],n[r]=n[l],n[l]=s,l<=h?r=c:l>=h&&(a=l-1)}return 0}}})();i.math=e})(F);(function(i){"use strict";var e=(function(){return{identity:function(t,n){typeof n>"u"&&(n=1);for(var r=t.data,a=t.rows,s=t.cols,o=s+1|0,c=a*s,l=c;--c>=0;)r[c]=0;for(c=l,l=0;l<c;)r[l]=n,l=l+o},transpose:function(t,n){for(var r=0,a=0,s=n.rows,o=n.cols,c=0,l=0,h=0,u=n.data,f=t.data;r<s;l+=1,c+=o,r++)for(h=l,a=0;a<o;h+=s,a++)f[h]=u[c+a]},multiply:function(t,n,r){for(var a=0,s=0,o=0,c=0,l=0,h=0,u=0,f=0,p=n.cols,g=n.rows,m=r.cols,x=n.data,d=r.data,_=t.data,y=0;a<g;c+=p,a++)for(u=0,s=0;s<m;f++,u++,s++){for(h=u,l=c,y=0,o=0;o<p;l++,h+=m,o++)y+=x[l]*d[h];_[f]=y}},multiply_ABt:function(t,n,r){for(var a=0,s=0,o=0,c=0,l=0,h=0,u=0,f=n.cols,p=n.rows,g=r.rows,m=n.data,x=r.data,d=t.data,_=0;a<p;c+=f,a++)for(h=0,s=0;s<g;u++,s++){for(l=c,_=0,o=0;o<f;l++,h++,o++)_+=m[l]*x[h];d[u]=_}},multiply_AtB:function(t,n,r){for(var a=0,s=0,o=0,c=0,l=0,h=0,u=0,f=0,p=n.cols,g=n.rows,m=r.cols,x=n.data,d=r.data,_=t.data,y=0;a<p;c++,a++)for(u=0,s=0;s<m;f++,u++,s++){for(h=u,l=c,y=0,o=0;o<g;l+=p,h+=m,o++)y+=x[l]*d[h];_[f]=y}},multiply_AAt:function(t,n){for(var r=0,a=0,s=0,o=0,c=0,l=0,h=0,u=0,f=0,p=n.cols,g=n.rows,m=n.data,x=t.data,d=0;r<g;o+=g+1,c=l,r++)for(u=o,f=o,h=c,a=r;a<g;u++,f+=g,a++){for(l=c,d=0,s=0;s<p;s++)d+=m[l++]*m[h++];x[u]=d,x[f]=d}},multiply_AtA:function(t,n){for(var r=0,a=0,s=0,o=0,c=0,l=0,h=0,u=0,f=0,p=n.cols,g=n.rows,m=n.data,x=t.data,d=0;r<p;h+=p,r++)for(o=r,f=h+r,u=f,a=r;a<p;u++,f+=p,a++){for(c=o,l=a,d=0,s=0;s<g;c+=p,l+=p,s++)d+=m[c]*m[l];x[u]=d,x[f]=d}},identity_3x3:function(t,n){typeof n>"u"&&(n=1);var r=t.data;r[0]=r[4]=r[8]=n,r[1]=r[2]=r[3]=0,r[5]=r[6]=r[7]=0},invert_3x3:function(t,n){var r=t.data,a=n.data,s=r[4],o=r[8],c=r[5],l=r[7],h=r[0],u=h*s,f=h*c,p=r[3],g=r[1],m=p*g,x=r[2],d=p*x,_=r[6],y=_*g,v=_*x,b=1/(u*o-f*l-m*o+d*l+y*c-v*s);a[0]=(s*o-c*l)*b,a[1]=-(g*o-x*l)*b,a[2]=-(-g*c+x*s)*b,a[3]=-(p*o-c*_)*b,a[4]=(h*o-v)*b,a[5]=-(f-d)*b,a[6]=-(-p*l+s*_)*b,a[7]=-(h*l-y)*b,a[8]=(u-m)*b},multiply_3x3:function(t,n,r){var a=t.data,s=n.data,o=r.data,c=s[0],l=s[1],h=s[2],u=s[3],f=s[4],p=s[5],g=s[6],m=s[7],x=s[8],d=o[0],_=o[1],y=o[2],v=o[3],b=o[4],S=o[5],E=o[6],w=o[7],M=o[8];a[0]=c*d+l*v+h*E,a[1]=c*_+l*b+h*w,a[2]=c*y+l*S+h*M,a[3]=u*d+f*v+p*E,a[4]=u*_+f*b+p*w,a[5]=u*y+f*S+p*M,a[6]=g*d+m*v+x*E,a[7]=g*_+m*b+x*w,a[8]=g*y+m*S+x*M},mat3x3_determinant:function(t){var n=t.data;return n[0]*n[4]*n[8]-n[0]*n[5]*n[7]-n[3]*n[1]*n[8]+n[3]*n[2]*n[7]+n[6]*n[1]*n[5]-n[6]*n[2]*n[4]},determinant_3x3:function(t,n,r,a,s,o,c,l,h){return t*s*h-t*o*l-a*n*h+a*r*l+c*n*o-c*r*s}}})();i.matmath=e})(F);(function(i){"use strict";var e=(function(){var t=function(s,o,c,l){l=s[o],s[o]=s[c],s[c]=l},n=function(s,o){return s=Math.abs(s),o=Math.abs(o),s>o?(o/=s,s*Math.sqrt(1+o*o)):o>0?(s/=o,o*Math.sqrt(1+s*s)):0},r=function(s,o,c,l,h,u){var f=F.EPSILON,p=0,g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0,S=u*u*30,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=F.cache.get_buffer(u<<2),z=F.cache.get_buffer(u<<2),B=U.i32,H=z.i32;if(l)for(;p<u;p++){for(m=p*h,g=0;g<u;g++)l[m+g]=0;l[m+p]=1}for(m=0;m<u;m++){if(c[m]=s[(o+1)*m],m<u-1){for(x=m+1,E=Math.abs(s[o*m+x]),p=m+2;p<u;p++)w=Math.abs(s[o*m+p]),E<w&&(E=w,x=p);B[m]=x}if(m>0){for(x=0,E=Math.abs(s[m]),p=1;p<m;p++)w=Math.abs(s[o*p+m]),E<w&&(E=w,x=p);H[m]=x}}if(u>1)for(;b<S;b++){for(m=0,E=Math.abs(s[B[0]]),p=1;p<u-1;p++)w=Math.abs(s[o*p+B[p]]),E<w&&(E=w,m=p);for(d=B[m],p=1;p<u;p++)w=Math.abs(s[o*H[p]+p]),E<w&&(E=w,m=H[p],d=p);if(M=s[o*m+d],Math.abs(M)<=f)break;for(T=(c[d]-c[m])*.5,A=Math.abs(T)+n(M,T),C=n(M,A),I=A/C,C=M/C,A=M/A*M,T<0&&(C=-C,A=-A),s[o*m+d]=0,c[m]-=A,c[d]+=A,p=0;p<m;p++)y=o*p+m,v=o*p+d,L=s[y],R=s[v],s[y]=L*I-R*C,s[v]=L*C+R*I;for(p=m+1;p<d;p++)y=o*m+p,v=o*p+d,L=s[y],R=s[v],s[y]=L*I-R*C,s[v]=L*C+R*I;for(p=d+1,y=o*m+p,v=o*d+p;p<u;p++,y++,v++)L=s[y],R=s[v],s[y]=L*I-R*C,s[v]=L*C+R*I;if(l)for(y=h*m,v=h*d,p=0;p<u;p++,y++,v++)L=l[y],R=l[v],l[y]=L*I-R*C,l[v]=L*C+R*I;for(g=0;g<2;g++){if(_=g==0?m:d,_<u-1){for(x=_+1,E=Math.abs(s[o*_+x]),p=_+2;p<u;p++)w=Math.abs(s[o*_+p]),E<w&&(E=w,x=p);B[_]=x}if(_>0){for(x=0,E=Math.abs(s[_]),p=1;p<_;p++)w=Math.abs(s[o*p+_]),E<w&&(E=w,x=p);H[_]=x}}}for(m=0;m<u-1;m++){for(x=m,p=m+1;p<u;p++)c[x]<c[p]&&(x=p);if(m!=x&&(t(c,x,m,E),l))for(p=0;p<u;p++)t(l,h*x+p,h*m+p,E)}F.cache.put_buffer(U),F.cache.put_buffer(z)},a=function(s,o,c,l,h,u,f,p){for(var g=F.EPSILON*2,m=F.FLT_MIN,x=0,d=0,_=0,y=0,v=Math.max(u,30),b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,H=0,$=0,K=0,te=4660,J=0,Z=0,re=0,Y=F.cache.get_buffer(f<<3),q=Y.f64;x<f;x++){for(_=0,R=0;_<u;_++)C=s[x*o+_],R+=C*C;if(q[x]=R,l){for(_=0;_<f;_++)l[x*h+_]=0;l[x*h+x]=1}}for(;y<v;y++){for(M=0,x=0;x<f-1;x++)for(d=x+1;d<f;d++){for(b=x*o|0,S=d*o|0,H=q[x],$=0,K=q[d],_=2,$+=s[b]*s[S],$+=s[b+1]*s[S+1];_<u;_++)$+=s[b+_]*s[S+_];if(!(Math.abs($)<=g*Math.sqrt(H*K))){for($*=2,U=H-K,z=n($,U),U<0?(B=(z-U)*.5,A=Math.sqrt(B/z),T=$/(z*A*2)):(T=Math.sqrt((z+U)/(z*2)),A=$/(z*T*2)),H=0,K=0,_=2,I=T*s[b]+A*s[S],L=-A*s[b]+T*s[S],s[b]=I,s[S]=L,H+=I*I,K+=L*L,I=T*s[b+1]+A*s[S+1],L=-A*s[b+1]+T*s[S+1],s[b+1]=I,s[S+1]=L,H+=I*I,K+=L*L;_<u;_++)I=T*s[b+_]+A*s[S+_],L=-A*s[b+_]+T*s[S+_],s[b+_]=I,s[S+_]=L,H+=I*I,K+=L*L;if(q[x]=H,q[d]=K,M=1,l)for(E=x*h|0,w=d*h|0,_=2,I=T*l[E]+A*l[w],L=-A*l[E]+T*l[w],l[E]=I,l[w]=L,I=T*l[E+1]+A*l[w+1],L=-A*l[E+1]+T*l[w+1],l[E+1]=I,l[w+1]=L;_<f;_++)I=T*l[E+_]+A*l[w+_],L=-A*l[E+_]+T*l[w+_],l[E+_]=I,l[w+_]=L}}if(M==0)break}for(x=0;x<f;x++){for(_=0,R=0;_<u;_++)C=s[x*o+_],R+=C*C;q[x]=Math.sqrt(R)}for(x=0;x<f-1;x++){for(d=x,_=x+1;_<f;_++)q[d]<q[_]&&(d=_);if(x!=d&&(t(q,x,d,R),l)){for(_=0;_<u;_++)t(s,x*o+_,d*o+_,C);for(_=0;_<f;_++)t(l,x*h+_,d*h+_,C)}}for(x=0;x<f;x++)c[x]=q[x];if(!l){F.cache.put_buffer(Y);return}for(x=0;x<p;x++){for(R=x<f?q[x]:0;R<=m;){for(Z=1/u,_=0;_<u;_++)te=te*214013+2531011,J=(te>>16&32767&256)!=0?Z:-Z,s[x*o+_]=J;for(y=0;y<2;y++)for(d=0;d<x;d++){for(R=0,_=0;_<u;_++)R+=s[x*o+_]*s[d*o+_];for(re=0,_=0;_<u;_++)C=s[x*o+_]-R*s[d*o+_],s[x*o+_]=C,re+=Math.abs(C);for(re=re?1/re:0,_=0;_<u;_++)s[x*o+_]*=re}for(R=0,_=0;_<u;_++)C=s[x*o+_],R+=C*C;R=Math.sqrt(R)}for(A=1/R,_=0;_<u;_++)s[x*o+_]*=A}F.cache.put_buffer(Y)};return{lu_solve:function(s,o){var c=0,l=0,h=0,u=1,f=s.cols,p=s.data,g=o.data,m,x,d,_;for(c=0;c<f;c++){for(h=c,l=c+1;l<f;l++)Math.abs(p[l*f+c])>Math.abs(p[h*f+c])&&(h=l);if(Math.abs(p[h*f+c])<F.EPSILON)return 0;if(h!=c){for(l=c;l<f;l++)t(p,c*f+l,h*f+l,m);t(g,c,h,m),u=-u}for(d=-1/p[c*f+c],l=c+1;l<f;l++){for(x=p[l*f+c]*d,h=c+1;h<f;h++)p[l*f+h]+=x*p[c*f+h];g[l]+=x*g[c]}p[c*f+c]=-d}for(c=f-1;c>=0;c--){for(_=g[c],h=c+1;h<f;h++)_-=p[c*f+h]*g[h];g[c]=_*p[c*f+c]}return 1},cholesky_solve:function(s,o){var c=0,l=0,h=0,u=0,f=0,p=0,g=0,m=s.cols,x=s.data,d=o.data,_,y;for(c=0;c<m;c++)for(y=1,u=c*m,f=u,l=c;l<m;l++){for(_=x[f+c],h=0;h<c;h++)_-=x[h*m+c]*x[f+h];if(l==c){if(x[f+c]=_,_==0)return 0;y=1/_}else x[u+l]=_,x[f+c]=_*y;f=f+m}for(u=0,p=0;p<m;p++){for(_=d[p],g=0;g<p;g++)_-=x[u+g]*d[g];d[p]=_,u=u+m}for(u=0,p=0;p<m;p++)d[p]/=x[u+p],u=u+m;for(p=m-1;p>=0;p--){for(_=d[p],g=p+1,u=g*m;g<m;g++)_-=x[u+p]*d[g],u=u+m;d[p]=_}return 1},svd_decompose:function(s,o,c,l,h){typeof h>"u"&&(h=0);var u=0,f=0,p=0,g=s.rows,m=s.cols,x=g,d=m,_=s.type|F.C1_t;x<d&&(u=1,f=x,x=d,d=f);var y=F.cache.get_buffer(x*x<<3),v=F.cache.get_buffer(d<<3),b=F.cache.get_buffer(d*d<<3),S=new F.matrix_t(x,x,_,y.data),E=new F.matrix_t(1,d,_,v.data),w=new F.matrix_t(d,d,_,b.data);if(u==0)F.matmath.transpose(S,s);else{for(f=0;f<m*g;f++)S.data[f]=s.data[f];for(;f<d*x;f++)S.data[f]=0}if(a(S.data,x,E.data,w.data,d,x,d,x),o){for(f=0;f<d;f++)o.data[f]=E.data[f];for(;f<m;f++)o.data[f]=0}if(u==0){if(c&&h&F.SVD_U_T)for(f=x*x;--f>=0;)c.data[f]=S.data[f];else c&&F.matmath.transpose(c,S);if(l&&h&F.SVD_V_T)for(f=d*d;--f>=0;)l.data[f]=w.data[f];else l&&F.matmath.transpose(l,w)}else{if(c&&h&F.SVD_U_T)for(f=d*d;--f>=0;)c.data[f]=w.data[f];else c&&F.matmath.transpose(c,w);if(l&&h&F.SVD_V_T)for(f=x*x;--f>=0;)l.data[f]=S.data[f];else l&&F.matmath.transpose(l,S)}F.cache.put_buffer(y),F.cache.put_buffer(v),F.cache.put_buffer(b)},svd_solve:function(s,o,c){var l=0,h=0,u=0,f=0,p=0,g=s.rows,m=s.cols,x=0,d=0,_=0,y=s.type|F.C1_t,v=F.cache.get_buffer(g*g<<3),b=F.cache.get_buffer(m<<3),S=F.cache.get_buffer(m*m<<3),E=new F.matrix_t(g,g,y,v.data),w=new F.matrix_t(1,m,y,b.data),M=new F.matrix_t(m,m,y,S.data),T=c.data,A=E.data,C=w.data,I=M.data;for(this.svd_decompose(s,w,E,M,0),_=F.EPSILON*C[0]*m;l<m;l++,p+=m){for(d=0,h=0;h<m;h++)if(C[h]>_){for(u=0,x=0,f=0;u<g;u++,f+=m)x+=A[f+h]*T[u];d+=x*I[p+h]/C[h]}o.data[l]=d}F.cache.put_buffer(v),F.cache.put_buffer(b),F.cache.put_buffer(S)},svd_invert:function(s,o){var c=0,l=0,h=0,u=0,f=0,p=0,g=o.rows,m=o.cols,x=0,d=0,_=o.type|F.C1_t,y=F.cache.get_buffer(g*g<<3),v=F.cache.get_buffer(m<<3),b=F.cache.get_buffer(m*m<<3),S=new F.matrix_t(g,g,_,y.data),E=new F.matrix_t(1,m,_,v.data),w=new F.matrix_t(m,m,_,b.data),M=s.data,T=S.data,A=E.data,C=w.data;for(this.svd_decompose(o,E,S,w,0),d=F.EPSILON*A[0]*m;c<m;c++,f+=m)for(l=0,u=0;l<g;l++,p++){for(h=0,x=0;h<m;h++,u++)A[h]>d&&(x+=C[f+h]*T[u]/A[h]);M[p]=x}F.cache.put_buffer(y),F.cache.put_buffer(v),F.cache.put_buffer(b)},eigenVV:function(s,o,c){for(var l=s.cols,h=l*l,u=s.type|F.C1_t,f=F.cache.get_buffer(l*l<<3),p=F.cache.get_buffer(l<<3),g=new F.matrix_t(l,l,u,f.data),m=new F.matrix_t(1,l,u,p.data);--h>=0;)g.data[h]=s.data[h];if(r(g.data,l,m.data,o?o.data:null,l,l),c)for(;--l>=0;)c.data[l]=m.data[l];F.cache.put_buffer(f),F.cache.put_buffer(p)}}})();i.linalg=e})(F);(function(i){"use strict";var e=(function(){var r=function(m){return m*m},a=function(m,x,d,_,y){for(var v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0;v<y;++v)b+=m[v].x,S+=m[v].y,M+=x[v].x,T+=x[v].y;for(b/=y,S/=y,M/=y,T/=y,v=0;v<y;++v)I=m[v].x-b,L=m[v].y-S,E+=Math.sqrt(I*I+L*L),I=x[v].x-M,L=x[v].y-T,A+=Math.sqrt(I*I+L*L);E/=y,A/=y,w=Math.SQRT2/E,C=Math.SQRT2/A,d[0]=d[4]=w,d[2]=-b*w,d[5]=-S*w,d[1]=d[3]=d[6]=d[7]=0,d[8]=1,_[0]=_[4]=C,_[2]=-M*C,_[5]=-T*C,_[1]=_[3]=_[6]=_[7]=0,_[8]=1},s=function(m,x){for(var d=0,_=0,y=x-1|0,v=0,b=0,S=0,E=0;d<y;++d)for(v=m[d].x-m[y].x,b=m[d].y-m[y].y,_=0;_<d;++_)if(S=m[_].x-m[y].x,E=m[_].y-m[y].y,Math.abs(S*b-E*v)<=F.EPSILON*(Math.abs(v)+Math.abs(b)+Math.abs(S)+Math.abs(E)))return!0;return!1},o=new F.matrix_t(3,3,F.F32_t|F.C1_t),c=new F.matrix_t(3,3,F.F32_t|F.C1_t),l=new F.matrix_t(6,6,F.F32_t|F.C1_t),h=new F.matrix_t(6,1,F.F32_t|F.C1_t),u=(function(){function m(){}return m.prototype.run=function(x,d,_,y){var v=0,b=0,S=_.type|F.C1_t,E=_.data,w=o.data,M=c.data,T,A,C=0,I=0;a(x,d,w,M,y);for(var L=F.cache.get_buffer(2*y*6<<3),R=F.cache.get_buffer(2*y<<3),U=new F.matrix_t(6,2*y,S,L.data),z=new F.matrix_t(1,2*y,S,R.data),B=U.data,H=z.data;v<y;++v)T=x[v],A=d[v],C=w[0]*T.x+w[1]*T.y+w[2],I=w[3]*T.x+w[4]*T.y+w[5],b=v*2*6,B[b]=C,B[b+1]=I,B[b+2]=1,B[b+3]=0,B[b+4]=0,B[b+5]=0,b+=6,B[b]=0,B[b+1]=0,B[b+2]=0,B[b+3]=C,B[b+4]=I,B[b+5]=1,H[v<<1]=M[0]*A.x+M[1]*A.y+M[2],H[(v<<1)+1]=M[3]*A.x+M[4]*A.y+M[5];return F.matmath.multiply_AtA(l,U),F.matmath.multiply_AtB(h,U,z),F.linalg.lu_solve(l,h),E[0]=h.data[0],E[1]=h.data[1],E[2]=h.data[2],E[3]=h.data[3],E[4]=h.data[4],E[5]=h.data[5],E[6]=0,E[7]=0,E[8]=1,F.matmath.invert_3x3(c,c),F.matmath.multiply_3x3(_,c,_),F.matmath.multiply_3x3(_,_,o),F.cache.put_buffer(L),F.cache.put_buffer(R),1},m.prototype.error=function(x,d,_,y,v){for(var b=0,S,E,w=_.data;b<v;++b)S=x[b],E=d[b],y[b]=r(E.x-w[0]*S.x-w[1]*S.y-w[2])+r(E.y-w[3]*S.x-w[4]*S.y-w[5])},m.prototype.check_subset=function(x,d,_){return!0},m})(),f=new F.matrix_t(9,9,F.F32_t|F.C1_t),p=new F.matrix_t(9,9,F.F32_t|F.C1_t),g=(function(){function m(){}return m.prototype.run=function(x,d,_,y){for(var v=0,b=0,S=_.data,E=o.data,w=c.data,M=f.data,T=p.data,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,H=0,$=0,K=0,te=0;v<y;++v)z+=d[v].x,B+=d[v].y,K+=x[v].x,te+=x[v].y;for(z/=y,B/=y,K/=y,te/=y,v=0;v<y;++v)R+=Math.abs(d[v].x-z),U+=Math.abs(d[v].y-B),H+=Math.abs(x[v].x-K),$+=Math.abs(x[v].y-te);if(Math.abs(R)<F.EPSILON||Math.abs(U)<F.EPSILON||Math.abs(H)<F.EPSILON||Math.abs($)<F.EPSILON)return 0;for(R=y/R,U=y/U,H=y/H,$=y/$,E[0]=H,E[1]=0,E[2]=-K*H,E[3]=0,E[4]=$,E[5]=-te*$,E[6]=0,E[7]=0,E[8]=1,w[0]=1/R,w[1]=0,w[2]=z,w[3]=0,w[4]=1/U,w[5]=B,w[6]=0,w[7]=0,w[8]=1,v=81;--v>=0;)M[v]=0;for(v=0;v<y;++v)A=(d[v].x-z)*R,C=(d[v].y-B)*U,I=(x[v].x-K)*H,L=(x[v].y-te)*$,M[0]+=I*I,M[1]+=I*L,M[2]+=I,M[6]+=I*-A*I,M[7]+=I*-A*L,M[8]+=I*-A,M[10]+=L*L,M[11]+=L,M[15]+=L*-A*I,M[16]+=L*-A*L,M[17]+=L*-A,M[20]+=1,M[24]+=-A*I,M[25]+=-A*L,M[26]+=-A,M[30]+=I*I,M[31]+=I*L,M[32]+=I,M[33]+=I*-C*I,M[34]+=I*-C*L,M[35]+=I*-C,M[40]+=L*L,M[41]+=L,M[42]+=L*-C*I,M[43]+=L*-C*L,M[44]+=L*-C,M[50]+=1,M[51]+=-C*I,M[52]+=-C*L,M[53]+=-C,M[60]+=-A*I*-A*I+-C*I*-C*I,M[61]+=-A*I*-A*L+-C*I*-C*L,M[62]+=-A*I*-A+-C*I*-C,M[70]+=-A*L*-A*L+-C*L*-C*L,M[71]+=-A*L*-A+-C*L*-C,M[80]+=-A*-A+-C*-C;for(v=0;v<9;++v)for(b=0;b<v;++b)M[v*9+b]=M[b*9+v];return F.linalg.eigenVV(f,p),S[0]=T[72],S[1]=T[73],S[2]=T[74],S[3]=T[75],S[4]=T[76],S[5]=T[77],S[6]=T[78],S[7]=T[79],S[8]=T[80],F.matmath.multiply_3x3(_,c,_),F.matmath.multiply_3x3(_,_,o),A=1/S[8],S[0]*=A,S[1]*=A,S[2]*=A,S[3]*=A,S[4]*=A,S[5]*=A,S[6]*=A,S[7]*=A,S[8]=1,1},m.prototype.error=function(x,d,_,y,v){for(var b=0,S,E,w=0,M=0,T=0,A=_.data;b<v;++b)S=x[b],E=d[b],w=1/(A[6]*S.x+A[7]*S.y+1),M=(A[0]*S.x+A[1]*S.y+A[2])*w-E.x,T=(A[3]*S.x+A[4]*S.y+A[5])*w-E.y,y[b]=M*M+T*T},m.prototype.check_subset=function(x,d,_){if(_==4){var y=0,v=x[0],b=x[1],S=x[2],E=x[3],w=d[0],M=d[1],T=d[2],A=d[3],C=v.x,I=v.y,L=1,R=b.x,U=b.y,z=1,B=S.x,H=S.y,$=1,K=w.x,te=w.y,J=1,Z=M.x,re=M.y,Y=1,q=T.x,ce=T.y,se=1,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,H,$),ge=F.matmath.determinant_3x3(K,te,J,Z,re,Y,q,ce,se);if(he*ge<0&&y++,C=b.x,I=b.y,R=S.x,U=S.y,B=E.x,H=E.y,K=M.x,te=M.y,Z=T.x,re=T.y,q=A.x,ce=A.y,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,H,$),ge=F.matmath.determinant_3x3(K,te,J,Z,re,Y,q,ce,se),he*ge<0&&y++,C=v.x,I=v.y,R=S.x,U=S.y,B=E.x,H=E.y,K=w.x,te=w.y,Z=T.x,re=T.y,q=A.x,ce=A.y,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,H,$),ge=F.matmath.determinant_3x3(K,te,J,Z,re,Y,q,ce,se),he*ge<0&&y++,C=v.x,I=v.y,R=b.x,U=b.y,B=E.x,H=E.y,K=w.x,te=w.y,Z=M.x,re=M.y,q=A.x,ce=A.y,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,H,$),ge=F.matmath.determinant_3x3(K,te,J,Z,re,Y,q,ce,se),he*ge<0&&y++,y!=0&&y!=4)return!1}return!0},m})();return{affine2d:u,homography2d:g}})(),t=(function(){function r(a,s,o,c){typeof a>"u"&&(a=0),typeof s>"u"&&(s=.5),typeof o>"u"&&(o=.5),typeof c>"u"&&(c=.99),this.size=a,this.thresh=s,this.eps=o,this.prob=c}return r.prototype.update_iters=function(a,s){var o=Math.log(1-this.prob),c=Math.log(1-Math.pow(1-a,this.size));return(c>=0||-o>=s*-c?s:Math.round(o/c))|0},r})(),n=(function(){var r=function(s,o,c,l,h,u,f){for(var p=1e3,g=[],m=0,x=0,d=0,_=0,y=!1;d<p;++d){for(m=0;m<l&&d<p;){for(y=!1,_=0;!y;)for(y=!0,_=g[m]=Math.floor(Math.random()*h)|0,x=0;x<m;++x)if(_==g[x]){y=!1;break}if(u[m]=o[_],f[m]=c[_],!s.check_subset(u,f,m+1)){d++;continue}++m}break}return m==l&&d<p},a=function(s,o,c,l,h,u,f,p){var g=0,m=0,x=0,d=u*u;for(s.error(c,l,o,f,h);m<h;++m)x=f[m]<=d,p[m]=x,g+=x;return g};return{ransac:function(s,o,c,l,h,u,f,p){if(typeof p>"u"&&(p=1e3),h<s.size)return!1;var g=s.size,m=p,x=0,d=!1,_=[],y=[],v=!1,b=u.cols,S=u.rows,E=u.type|F.C1_t,w=F.cache.get_buffer(b*S<<3),M=F.cache.get_buffer(h),T=F.cache.get_buffer(h<<2),A=new F.matrix_t(b,S,E,w.data),C=new F.matrix_t(h,1,F.U8C1_t,M.data),I=-1,L=0,R=0,U=T.f32;if(h==g){if(o.run(c,l,A,h)<=0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;if(A.copy_to(u),f)for(;--h>=0;)f.data[h]=1;return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!0}for(;x<m;++x){if(v=r(o,c,l,g,h,_,y),!v){if(x==0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;break}R=o.run(_,y,A,g),!(R<=0)&&(L=a(o,A,c,l,h,s.thresh,U,C.data),L>Math.max(I,g-1)&&(A.copy_to(u),I=L,f&&C.copy_to(f),m=s.update_iters((h-L)/h,m),d=!0))}return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),d},lmeds:function(s,o,c,l,h,u,f,p){if(typeof p>"u"&&(p=1e3),h<s.size)return!1;var g=s.size,m=p,x=0,d=!1,_=[],y=[],v=!1,b=u.cols,S=u.rows,E=u.type|F.C1_t,w=F.cache.get_buffer(b*S<<3),M=F.cache.get_buffer(h),T=F.cache.get_buffer(h<<2),A=new F.matrix_t(b,S,E,w.data),C=new F.matrix_t(h,1,F.U8_t|F.C1_t,M.data),I=0,L=0,R=T.f32,U=1e9,z=0,B=0;if(s.eps=.45,m=s.update_iters(s.eps,m),h==g){if(o.run(c,l,A,h)<=0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;if(A.copy_to(u),f)for(;--h>=0;)f.data[h]=1;return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!0}for(;x<m;++x){if(v=r(o,c,l,g,h,_,y),!v){if(x==0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;break}L=o.run(_,y,A,g),!(L<=0)&&(o.error(c,l,A,R,h),B=F.math.median(R,0,h-1),B<U&&(U=B,A.copy_to(u),d=!0))}return d&&(z=2.5*1.4826*(1+5/(h-g))*Math.sqrt(U),z=Math.max(z,.001),I=a(o,u,c,l,h,z,R,C.data),f&&C.copy_to(f),d=I>=g),F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),d}}})();i.ransac_params_t=t,i.motion_model=e,i.motion_estimator=n})(F);(function(i){"use strict";var e=(function(){var t=function(s,o,c,l){for(var h=0,u=s.channel,f=s.cols,p=s.rows,g=s.data,m=o.data,x=f/c,d=p/l,_=x*d*65536|0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,H=F.cache.get_buffer(c*u<<2),$=F.cache.get_buffer(c*u<<2),K=F.cache.get_buffer(f*2*3<<2),te=H.i32,J=$.i32,Z=K.i32;y<c;y++){for(A=y*x,C=A+x,E=A+1-1e-6|0,w=C|0,E=Math.min(E,f-1),w=Math.min(w,f-1),E>A&&(Z[T++]=y*u|0,Z[T++]=(E-1)*u|0,Z[T++]=(E-A)*256|0,h++),b=E;b<w;b++)h++,Z[T++]=y*u|0,Z[T++]=b*u|0,Z[T++]=256;C-w>.001&&(h++,Z[T++]=y*u|0,Z[T++]=w*u|0,Z[T++]=(C-w)*256|0)}for(y=0;y<c*u;y++)te[y]=J[y]=0;for(v=0,S=0;S<p;S++){for(I=f*S,T=0;T<h;T++)for(R=Z[T*3],E=Z[T*3+1],U=Z[T*3+2],M=0;M<u;M++)te[R+M]+=g[I+E+M]*U;if((v+1)*d<=S+1||S==p-1){if(z=Math.max(S+1-(v+1)*d,0)*256|0,B=256-z,L=c*v,z<=0)for(y=0;y<c*u;y++)m[L+y]=Math.min(Math.max((J[y]+te[y]*256)/_,0),255),J[y]=te[y]=0;else for(y=0;y<c*u;y++)m[L+y]=Math.min(Math.max((J[y]+te[y]*B)/_,0),255),J[y]=te[y]*z,te[y]=0;v++}else for(y=0;y<c*u;y++)J[y]+=te[y]*256,te[y]=0}F.cache.put_buffer($),F.cache.put_buffer(H),F.cache.put_buffer(K)},n=function(s,o,c,l){for(var h=0,u=s.channel,f=s.cols,p=s.rows,g=s.data,m=o.data,x=f/c,d=p/l,_=1/(x*d),y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,H=F.cache.get_buffer(c*u<<2),$=F.cache.get_buffer(c*u<<2),K=F.cache.get_buffer(f*2*3<<2),te=H.f32,J=$.f32,Z=K.f32;y<c;y++){for(A=y*x,C=A+x,E=A+1-1e-6|0,w=C|0,E=Math.min(E,f-1),w=Math.min(w,f-1),E>A&&(h++,Z[T++]=(E-1)*u|0,Z[T++]=y*u|0,Z[T++]=(E-A)*_),b=E;b<w;b++)h++,Z[T++]=b*u|0,Z[T++]=y*u|0,Z[T++]=_;C-w>.001&&(h++,Z[T++]=w*u|0,Z[T++]=y*u|0,Z[T++]=(C-w)*_)}for(y=0;y<c*u;y++)te[y]=J[y]=0;for(v=0,S=0;S<p;S++){for(I=f*S,T=0;T<h;T++)for(E=Z[T*3]|0,R=Z[T*3+1]|0,U=Z[T*3+2],M=0;M<u;M++)te[R+M]+=g[I+E+M]*U;if((v+1)*d<=S+1||S==p-1){if(z=Math.max(S+1-(v+1)*d,0),B=1-z,L=c*v,Math.abs(z)<.001)for(y=0;y<c*u;y++)m[L+y]=J[y]+te[y],J[y]=te[y]=0;else for(y=0;y<c*u;y++)m[L+y]=J[y]+te[y]*B,J[y]=te[y]*z,te[y]=0;v++}else for(y=0;y<c*u;y++)J[y]+=te[y],te[y]=0}F.cache.put_buffer($),F.cache.put_buffer(H),F.cache.put_buffer(K)},r=function(s,o,c,l,h,u,f,p){for(var g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=u[0],w=0,M=l<<1,T=l*3,A=l<<2;g<h;++g){for(y=o[d],m=0;m<p;++m)s[m]=y;for(m=0;m<=l-2;m+=2)s[m+p]=o[d+m],s[m+p+1]=o[d+m+1];for(;m<l;++m)s[m+p]=o[d+m];for(y=o[d+l-1],m=l;m<p+l;++m)s[m+p]=y;for(m=0;m<=l-4;m+=4){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,x=1;x<f;++x)w=u[x],y+=s[x+m]*w,v+=s[x+m+1]*w,b+=s[x+m+2]*w,S+=s[x+m+3]*w;c[_+m]=Math.min(y>>8,255),c[_+m+1]=Math.min(v>>8,255),c[_+m+2]=Math.min(b>>8,255),c[_+m+3]=Math.min(S>>8,255)}for(;m<l;++m){for(y=s[m]*E,x=1;x<f;++x)y+=s[x+m]*u[x];c[_+m]=Math.min(y>>8,255)}d+=l,_+=l}for(g=0;g<l;++g){for(y=c[g],m=0;m<p;++m)s[m]=y;for(x=g,m=0;m<=h-2;m+=2,x+=M)s[m+p]=c[x],s[m+p+1]=c[x+l];for(;m<h;++m,x+=l)s[m+p]=c[x];for(y=c[(h-1)*l+g],m=h;m<p+h;++m)s[m+p]=y;for(_=g,m=0;m<=h-4;m+=4,_+=A){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,x=1;x<f;++x)w=u[x],y+=s[x+m]*w,v+=s[x+m+1]*w,b+=s[x+m+2]*w,S+=s[x+m+3]*w;c[_]=Math.min(y>>8,255),c[_+l]=Math.min(v>>8,255),c[_+M]=Math.min(b>>8,255),c[_+T]=Math.min(S>>8,255)}for(;m<h;++m,_+=l){for(y=s[m]*E,x=1;x<f;++x)y+=s[x+m]*u[x];c[_]=Math.min(y>>8,255)}}},a=function(s,o,c,l,h,u,f,p){for(var g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=u[0],w=0,M=l<<1,T=l*3,A=l<<2;g<h;++g){for(y=o[d],m=0;m<p;++m)s[m]=y;for(m=0;m<=l-2;m+=2)s[m+p]=o[d+m],s[m+p+1]=o[d+m+1];for(;m<l;++m)s[m+p]=o[d+m];for(y=o[d+l-1],m=l;m<p+l;++m)s[m+p]=y;for(m=0;m<=l-4;m+=4){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,x=1;x<f;++x)w=u[x],y+=s[x+m]*w,v+=s[x+m+1]*w,b+=s[x+m+2]*w,S+=s[x+m+3]*w;c[_+m]=y,c[_+m+1]=v,c[_+m+2]=b,c[_+m+3]=S}for(;m<l;++m){for(y=s[m]*E,x=1;x<f;++x)y+=s[x+m]*u[x];c[_+m]=y}d+=l,_+=l}for(g=0;g<l;++g){for(y=c[g],m=0;m<p;++m)s[m]=y;for(x=g,m=0;m<=h-2;m+=2,x+=M)s[m+p]=c[x],s[m+p+1]=c[x+l];for(;m<h;++m,x+=l)s[m+p]=c[x];for(y=c[(h-1)*l+g],m=h;m<p+h;++m)s[m+p]=y;for(_=g,m=0;m<=h-4;m+=4,_+=A){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,x=1;x<f;++x)w=u[x],y+=s[x+m]*w,v+=s[x+m+1]*w,b+=s[x+m+2]*w,S+=s[x+m+3]*w;c[_]=y,c[_+l]=v,c[_+M]=b,c[_+T]=S}for(;m<h;++m,_+=l){for(y=s[m]*E,x=1;x<f;++x)y+=s[x+m]*u[x];c[_]=y}}};return{grayscale:function(s,o,c,l,h){typeof h>"u"&&(h=F.COLOR_RGBA2GRAY);var u=0,f=0,p=0,g=0,m=0,x=0,d=4899,_=9617,y=1868,v=4;(h==F.COLOR_BGRA2GRAY||h==F.COLOR_BGR2GRAY)&&(d=1868,y=4899),(h==F.COLOR_RGB2GRAY||h==F.COLOR_BGR2GRAY)&&(v=3);var b=v<<1,S=v*3|0;l.resize(o,c,1);var E=l.data;for(f=0;f<c;++f,g+=o,p+=o*v){for(u=0,m=p,x=g;u<=o-4;u+=4,m+=v<<2,x+=4)E[x]=s[m]*d+s[m+1]*_+s[m+2]*y+8192>>14,E[x+1]=s[m+v]*d+s[m+v+1]*_+s[m+v+2]*y+8192>>14,E[x+2]=s[m+b]*d+s[m+b+1]*_+s[m+b+2]*y+8192>>14,E[x+3]=s[m+S]*d+s[m+S+1]*_+s[m+S+2]*y+8192>>14;for(;u<o;++u,++x,m+=v)E[x]=s[m]*d+s[m+1]*_+s[m+2]*y+8192>>14}},resample:function(s,o,c,l){var h=s.rows,u=s.cols;h>l&&u>c&&(o.resize(c,l,s.channel),s.type&F.U8_t&&o.type&F.U8_t&&h*u/(l*c)<256?t(s,o,c,l):n(s,o,c,l))},box_blur_gray:function(s,o,c,l){typeof l>"u"&&(l=0);var h=s.cols,u=s.rows,f=u<<1,p=h<<1,g=0,m=0,x=0,d=0,_=(c<<1)+1|0,y=c+1|0,v=y+1|0,b=l&F.BOX_BLUR_NOSCALE?1:1/(_*_),S=F.cache.get_buffer(h*u<<2),E=0,w=0,M=0,T=0,A=0,C=S.i32,I=s.data,L=0;for(o.resize(h,u,s.channel),x=0;x<u;++x){for(w=x,E=y*I[M],g=M+1|0,d=M+c|0;g<=d;++g)E+=I[g];for(T=M+y|0,A=M,L=I[A],m=0;m<c;++m,w+=u)C[w]=E,E+=I[T]-L,T++;for(;m<h-v;m+=2,w+=f)C[w]=E,E+=I[T]-I[A],C[w+u]=E,E+=I[T+1]-I[A+1],T+=2,A+=2;for(;m<h-y;++m,w+=u)C[w]=E,E+=I[T]-I[A],T++,A++;for(L=I[T-1];m<h;++m,w+=u)C[w]=E,E+=L-I[A],A++;M+=h}if(M=0,I=o.data,b==1)for(x=0;x<h;++x){for(w=x,E=y*C[M],g=M+1|0,d=M+c|0;g<=d;++g)E+=C[g];for(T=M+y,A=M,L=C[A],m=0;m<c;++m,w+=h)I[w]=E,E+=C[T]-L,T++;for(;m<u-v;m+=2,w+=p)I[w]=E,E+=C[T]-C[A],I[w+h]=E,E+=C[T+1]-C[A+1],T+=2,A+=2;for(;m<u-y;++m,w+=h)I[w]=E,E+=C[T]-C[A],T++,A++;for(L=C[T-1];m<u;++m,w+=h)I[w]=E,E+=L-C[A],A++;M+=u}else for(x=0;x<h;++x){for(w=x,E=y*C[M],g=M+1|0,d=M+c|0;g<=d;++g)E+=C[g];for(T=M+y,A=M,L=C[A],m=0;m<c;++m,w+=h)I[w]=E*b,E+=C[T]-L,T++;for(;m<u-v;m+=2,w+=p)I[w]=E*b,E+=C[T]-C[A],I[w+h]=E*b,E+=C[T+1]-C[A+1],T+=2,A+=2;for(;m<u-y;++m,w+=h)I[w]=E*b,E+=C[T]-C[A],T++,A++;for(L=C[T-1];m<u;++m,w+=h)I[w]=E*b,E+=L-C[A],A++;M+=u}F.cache.put_buffer(S)},gaussian_blur:function(s,o,c,l){typeof l>"u"&&(l=0),typeof c>"u"&&(c=0),c=c==0?Math.max(1,4*l+1-1e-8)*2+1|0:c;var h=c>>1,u=s.cols,f=s.rows,p=s.type,g=p&F.U8_t;o.resize(u,f,s.channel);var m=s.data,x=o.data,d,_,y=c+Math.max(f,u)|0,v=F.cache.get_buffer(y<<2),b=F.cache.get_buffer(c<<2);g?(d=v.i32,_=b.i32):p&F.S32_t?(d=v.i32,_=b.f32):(d=v.f32,_=b.f32),F.math.get_gaussian_kernel(c,l,_,p),g?r(d,m,x,u,f,_,c,h):a(d,m,x,u,f,_,c,h),F.cache.put_buffer(v),F.cache.put_buffer(b)},pyrdown:function(s,o,c,l){typeof c>"u"&&(c=0),typeof l>"u"&&(l=0);var h=s.cols,u=s.rows,f=h>>1,p=u>>1,g=f-(c<<1),m=p-(l<<1),x=0,d=0,_=c+l*h,y=0,v=0,b=0;o.resize(f,p,s.channel);var S=s.data,E=o.data;for(d=0;d<m;++d){for(y=_,b=v,x=0;x<=g-2;x+=2,b+=2,y+=4)E[b]=S[y]+S[y+1]+S[y+h]+S[y+h+1]+2>>2,E[b+1]=S[y+2]+S[y+3]+S[y+h+2]+S[y+h+3]+2>>2;for(;x<g;++x,++b,y+=2)E[b]=S[y]+S[y+1]+S[y+h]+S[y+h+1]+2>>2;_+=h<<1,v+=f}},scharr_derivatives:function(s,o){var c=s.cols,l=s.rows,h=c<<1,u=0,f=0,p=0,g,m,x,d,_,y,v=0,b=0,S=0,E=0,w,M;o.resize(c,l,2);var T=s.data,A=o.data,C=F.cache.get_buffer(c+2<<2),I=F.cache.get_buffer(c+2<<2);for(s.type&F.U8_t||s.type&F.S32_t?(w=C.i32,M=I.i32):(w=C.f32,M=I.f32);f<l;++f,b+=c){for(v=(f>0?f-1:1)*c|0,S=(f<l-1?f+1:l-2)*c|0,E=f*h|0,u=0,p=1;u<=c-2;u+=2,p+=2)g=T[v+u],m=T[S+u],w[p]=(g+m)*3+T[b+u]*10,M[p]=m-g,g=T[v+u+1],m=T[S+u+1],w[p+1]=(g+m)*3+T[b+u+1]*10,M[p+1]=m-g;for(;u<c;++u,++p)g=T[v+u],m=T[S+u],w[p]=(g+m)*3+T[b+u]*10,M[p]=m-g;for(u=c+1|0,w[0]=w[1],w[u]=w[c],M[0]=M[1],M[u]=M[c],u=0;u<=c-4;u+=4)g=M[u+2],m=M[u+1],x=M[u+3],d=M[u+4],_=w[u+2],y=w[u+3],A[E++]=_-w[u],A[E++]=(g+M[u])*3+m*10,A[E++]=y-w[u+1],A[E++]=(x+m)*3+g*10,A[E++]=w[u+4]-_,A[E++]=(d+g)*3+x*10,A[E++]=w[u+5]-y,A[E++]=(M[u+5]+x)*3+d*10;for(;u<c;++u)A[E++]=w[u+2]-w[u],A[E++]=(M[u+2]+M[u])*3+M[u+1]*10}F.cache.put_buffer(C),F.cache.put_buffer(I)},sobel_derivatives:function(s,o){var c=s.cols,l=s.rows,h=c<<1,u=0,f=0,p=0,g,m,x,d,_,y,v=0,b=0,S=0,E=0,w,M;o.resize(c,l,2);var T=s.data,A=o.data,C=F.cache.get_buffer(c+2<<2),I=F.cache.get_buffer(c+2<<2);for(s.type&F.U8_t||s.type&F.S32_t?(w=C.i32,M=I.i32):(w=C.f32,M=I.f32);f<l;++f,b+=c){for(v=(f>0?f-1:1)*c|0,S=(f<l-1?f+1:l-2)*c|0,E=f*h|0,u=0,p=1;u<=c-2;u+=2,p+=2)g=T[v+u],m=T[S+u],w[p]=g+m+T[b+u]*2,M[p]=m-g,g=T[v+u+1],m=T[S+u+1],w[p+1]=g+m+T[b+u+1]*2,M[p+1]=m-g;for(;u<c;++u,++p)g=T[v+u],m=T[S+u],w[p]=g+m+T[b+u]*2,M[p]=m-g;for(u=c+1|0,w[0]=w[1],w[u]=w[c],M[0]=M[1],M[u]=M[c],u=0;u<=c-4;u+=4)g=M[u+2],m=M[u+1],x=M[u+3],d=M[u+4],_=w[u+2],y=w[u+3],A[E++]=_-w[u],A[E++]=g+M[u]+m*2,A[E++]=y-w[u+1],A[E++]=x+m+g*2,A[E++]=w[u+4]-_,A[E++]=d+g+x*2,A[E++]=w[u+5]-y,A[E++]=M[u+5]+x+d*2;for(;u<c;++u)A[E++]=w[u+2]-w[u],A[E++]=M[u+2]+M[u]+M[u+1]*2}F.cache.put_buffer(C),F.cache.put_buffer(I)},compute_integral_image:function(s,o,c,l){var h=s.cols|0,u=s.rows|0,f=s.data,p=h+1|0,g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0;if(o&&c){for(;_<p;++_)o[_]=0,c[_]=0;for(x=p+1|0,d=1,_=0,b=0;_<u;++_,++x,++d){for(g=m=0,y=0;y<=h-2;y+=2,b+=2,x+=2,d+=2)v=f[b],g+=v,m+=v*v,o[x]=o[d]+g,c[x]=c[d]+m,v=f[b+1],g+=v,m+=v*v,o[x+1]=o[d+1]+g,c[x+1]=c[d+1]+m;for(;y<h;++y,++b,++x,++d)v=f[b],g+=v,m+=v*v,o[x]=o[d]+g,c[x]=c[d]+m}}else if(o){for(;_<p;++_)o[_]=0;for(x=p+1|0,d=1,_=0,b=0;_<u;++_,++x,++d){for(g=0,y=0;y<=h-2;y+=2,b+=2,x+=2,d+=2)g+=f[b],o[x]=o[d]+g,g+=f[b+1],o[x+1]=o[d+1]+g;for(;y<h;++y,++b,++x,++d)g+=f[b],o[x]=o[d]+g}}else if(c){for(;_<p;++_)c[_]=0;for(x=p+1|0,d=1,_=0,b=0;_<u;++_,++x,++d){for(m=0,y=0;y<=h-2;y+=2,b+=2,x+=2,d+=2)v=f[b],m+=v*v,c[x]=c[d]+m,v=f[b+1],m+=v*v,c[x+1]=c[d+1]+m;for(;y<h;++y,++b,++x,++d)v=f[b],m+=v*v,c[x]=c[d]+m}}if(l){for(_=0;_<p;++_)l[_]=0;for(x=p+1|0,d=0,_=0,b=0;_<u;++_,++x,++d){for(y=0;y<=h-2;y+=2,b+=2,x+=2,d+=2)l[x]=f[b]+l[d],l[x+1]=f[b+1]+l[d+1];for(;y<h;++y,++b,++x,++d)l[x]=f[b]+l[d]}for(x=p+h|0,d=h,_=0;_<u;++_,x+=p,d+=p)l[x]+=l[d];for(y=h-1;y>0;--y)for(x=y+u*p,d=x-p,_=u;_>0;--_,x-=p,d-=p)l[x]+=l[d]+l[d+1]}},equalize_histogram:function(s,o){var c=s.cols,l=s.rows,h=s.data;o.resize(c,l,s.channel);var u=o.data,f=c*l,p=0,g=0,m,x,d=F.cache.get_buffer(1024);for(m=d.i32;p<256;++p)m[p]=0;for(p=0;p<f;++p)++m[h[p]];for(g=m[0],p=1;p<256;++p)g=m[p]+=g;for(x=255/f,p=0;p<f;++p)u[p]=m[h[p]]*x+.5|0;F.cache.put_buffer(d)},canny:function(s,o,c,l){var h=s.cols,u=s.rows,f=s.data;o.resize(h,u,s.channel);var p=o.data,g=0,m=0,x=0,d=h<<1,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=F.cache.get_buffer(u*d<<2),A=F.cache.get_buffer(3*(h+2)<<2),C=F.cache.get_buffer((u+2)*(h+2)<<2),I=F.cache.get_buffer(u*h<<2),L=A.i32,R=C.i32,U=I.i32,z=T.i32,B=new F.matrix_t(h,u,F.S32C2_t,T.data),H=1,$=h+2+1|0,K=2*(h+2)+1|0,te=h+2|0,J=te+1|0,Z=0;for(this.sobel_derivatives(s,B),c>l&&(g=c,c=l,l=g),g=3*(h+2)|0;--g>=0;)L[g]=0;for(g=(u+2)*(h+2)|0;--g>=0;)R[g]=0;for(;m<h;++m,x+=2)b=z[x],S=z[x+1],L[$+m]=(b^b>>31)-(b>>31)+((S^S>>31)-(S>>31));for(g=1;g<=u;++g,x+=d){if(g==u)for(m=K+h;--m>=K;)L[m]=0;else for(m=0;m<h;m++)b=z[x+(m<<1)],S=z[x+(m<<1)+1],L[K+m]=(b^b>>31)-(b>>31)+((S^S>>31)-(S>>31));for(_=x-d|0,R[J-1]=0,y=0,m=0;m<h;++m,_+=2){if(v=L[$+m],v>c){if(b=z[_],S=z[_+1],E=b^S,b=(b^b>>31)-(b>>31)|0,S=(S^S>>31)-(S>>31)|0,w=b*13573,M=w+(b+b<<15),S<<=15,S<w){if(v>L[$+m-1]&&v>=L[$+m+1]){v>l&&!y&&R[J+m-te]!=2?(R[J+m]=2,y=1,U[Z++]=J+m):R[J+m]=1;continue}}else if(S>M){if(v>L[H+m]&&v>=L[K+m]){v>l&&!y&&R[J+m-te]!=2?(R[J+m]=2,y=1,U[Z++]=J+m):R[J+m]=1;continue}}else if(E=E<0?-1:1,v>L[H+m-E]&&v>L[K+m+E]){v>l&&!y&&R[J+m-te]!=2?(R[J+m]=2,y=1,U[Z++]=J+m):R[J+m]=1;continue}}R[J+m]=0,y=0}R[J+h]=0,J+=te,m=H,H=$,$=K,K=m}for(m=J-te-1,g=0;g<te;++g,++m)R[m]=0;for(;Z>0;)J=U[--Z],J-=te+1,R[J]==1&&(R[J]=2,U[Z++]=J),J+=1,R[J]==1&&(R[J]=2,U[Z++]=J),J+=1,R[J]==1&&(R[J]=2,U[Z++]=J),J+=te,R[J]==1&&(R[J]=2,U[Z++]=J),J-=2,R[J]==1&&(R[J]=2,U[Z++]=J),J+=te,R[J]==1&&(R[J]=2,U[Z++]=J),J+=1,R[J]==1&&(R[J]=2,U[Z++]=J),J+=1,R[J]==1&&(R[J]=2,U[Z++]=J);for(J=te+1,H=0,g=0;g<u;++g,J+=te)for(m=0;m<h;++m)p[H++]=(R[J+m]==2)*255;F.cache.put_buffer(T),F.cache.put_buffer(A),F.cache.put_buffer(C),F.cache.put_buffer(I)},warp_perspective:function(s,o,c,l){typeof l>"u"&&(l=0);for(var h=s.cols|0,u=s.rows|0,f=o.cols|0,p=o.rows|0,g=s.data,m=o.data,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=c.data,U=R[0],z=R[1],B=R[2],H=R[3],$=R[4],K=R[5],te=R[6],J=R[7],Z=R[8],re=0;d<p;++d)for(E=z*d+B,w=$*d+K,M=J*d+Z,x=0;x<f;++x,++re,E+=U,w+=H,M+=te)T=1/M,b=E*T,S=w*T,y=b|0,v=S|0,b>0&&S>0&&y<h-1&&v<u-1?(A=Math.max(b-y,0),C=Math.max(S-v,0),_=h*v+y|0,I=g[_]+A*(g[_+1]-g[_]),L=g[_+h]+A*(g[_+h+1]-g[_+h]),m[re]=I+C*(L-I)):m[re]=l},warp_affine:function(s,o,c,l){typeof l>"u"&&(l=0);for(var h=s.cols,u=s.rows,f=o.cols,p=o.rows,g=s.data,m=o.data,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=c.data,C=A[0],I=A[1],L=A[2],R=A[3],U=A[4],z=A[5],B=0;d<p;++d)for(b=I*d+L,S=U*d+z,x=0;x<f;++x,++B,b+=C,S+=R)y=b|0,v=S|0,y>=0&&v>=0&&y<h-1&&v<u-1?(E=b-y,w=S-v,_=h*v+y,M=g[_]+E*(g[_+1]-g[_]),T=g[_+h]+E*(g[_+h+1]-g[_+h]),m[B]=M+w*(T-M)):m[B]=l},skindetector:function(s,o){for(var c,l,h,u,f=s.width*s.height;f--;)u=f*4,c=s.data[u],l=s.data[u+1],h=s.data[u+2],c>95&&l>40&&h>20&&c>l&&c>h&&c-Math.min(l,h)>15&&Math.abs(c-l)>15?o[f]=255:o[f]=0}}})();i.imgproc=e})(F);(function(i){"use strict";var e=(function(){var t=new Int32Array([0,3,1,3,2,2,3,1,3,0,3,-1,2,-2,1,-3,0,-3,-1,-3,-2,-2,-3,-1,-3,0,-3,1,-2,2,-1,3]),n=new Uint8Array(512),r=new Int32Array(25),a=new Int32Array(25),s=function(l,h,u){for(var f=0,p=t;f<u;++f)l[f]=p[f<<1]+p[(f<<1)+1]*h;for(;f<25;++f)l[f]=l[f-u]},o=function(l,h,u,f,p){for(var g=25,m=0,x=l[h],d=p,_=0,y=0,v=0;m<g;++m)f[m]=x-l[h+u[m]];for(m=0;m<16;m+=2)_=Math.min(f[m+1],f[m+2]),_=Math.min(_,f[m+3]),!(_<=d)&&(_=Math.min(_,f[m+4]),_=Math.min(_,f[m+5]),_=Math.min(_,f[m+6]),_=Math.min(_,f[m+7]),_=Math.min(_,f[m+8]),d=Math.max(d,Math.min(_,f[m])),d=Math.max(d,Math.min(_,f[m+9])));for(y=-d,m=0;m<16;m+=2)v=Math.max(f[m+1],f[m+2]),v=Math.max(v,f[m+3]),v=Math.max(v,f[m+4]),v=Math.max(v,f[m+5]),!(v>=y)&&(v=Math.max(v,f[m+6]),v=Math.max(v,f[m+7]),v=Math.max(v,f[m+8]),y=Math.min(y,Math.max(v,f[m])),y=Math.min(y,Math.max(v,f[m+9])));return-y-1},c=20;return{set_threshold:function(l){c=Math.min(Math.max(l,0),255);for(var h=-255;h<=255;++h)n[h+255]=h<-c?1:h>c?2:0;return c},detect:function(l,h,u){typeof u>"u"&&(u=3);var f=8,p=25,g=l.data,m=l.cols,x=l.rows,d=0,_=0,y=0,v=0,b=0,S=0,E=F.cache.get_buffer(3*m),w=F.cache.get_buffer((m+1)*3<<2),M=E.u8,T=w.i32,A=r,C=a,I=Math.max(3,u),L=Math.min(x-2,x-u),R=Math.max(3,u),U=Math.min(m-3,m-u),z=0,B=0,H,$=o,K=n,te=c,J=0,Z=0,re=0,Y=0,q=0,ce=0,se=0,he=0,ge=0,Xe=0,O=0,Fe=0;s(A,m,16);var Ue=A[0],Ee=A[1],ve=A[2],Ge=A[3],ye=A[4],Oe=A[5],rt=A[6],Qe=A[7],N=A[8],P=A[9],W=A[10],ie=A[11],oe=A[12],ne=A[13],Ae=A[14],de=A[15];for(d=0;d<m*3;++d)M[d]=0;for(d=I;d<L;++d){for(se=d*m+R|0,S=(d-3)%3,ce=S*m|0,q=S*(m+1)|0,_=0;_<m;++_)M[ce+_]=0;if(Y=0,d<L-1){for(_=R;_<U;++_,++se)if(J=g[se],Z=-J+255,re=K[Z+g[se+Ue]]|K[Z+g[se+N]],re!=0&&(re&=K[Z+g[se+ve]]|K[Z+g[se+W]],re&=K[Z+g[se+ye]]|K[Z+g[se+oe]],re&=K[Z+g[se+rt]]|K[Z+g[se+Ae]],re!=0)){if(re&=K[Z+g[se+Ee]]|K[Z+g[se+P]],re&=K[Z+g[se+Ge]]|K[Z+g[se+ie]],re&=K[Z+g[se+Oe]]|K[Z+g[se+ne]],re&=K[Z+g[se+Qe]]|K[Z+g[se+de]],re&1)for(v=J-te,z=0,y=0;y<p;++y)if(b=g[se+A[y]],b<v){if(++z,z>f){++Y,T[q+Y]=_,M[ce+_]=$(g,se,A,C,te);break}}else z=0;if(re&2)for(v=J+te,z=0,y=0;y<p;++y)if(b=g[se+A[y]],b>v){if(++z,z>f){++Y,T[q+Y]=_,M[ce+_]=$(g,se,A,C,te);break}}else z=0}}if(T[q+m]=Y,d!=I)for(S=(d-4+3)%3,he=S*m|0,q=S*(m+1)|0,S=(d-5+3)%3,ge=S*m|0,Y=T[q+m],y=0;y<Y;++y)_=T[q+y],Xe=_+1|0,O=_-1|0,Fe=M[he+_],Fe>M[he+Xe]&&Fe>M[he+O]&&Fe>M[ge+O]&&Fe>M[ge+_]&&Fe>M[ge+Xe]&&Fe>M[ce+O]&&Fe>M[ce+_]&&Fe>M[ce+Xe]&&(H=h[B],H.x=_,H.y=d-1,H.score=Fe,B++)}return F.cache.put_buffer(E),F.cache.put_buffer(w),B}}})();i.fast_corners=e,e.set_threshold(20)})(F);(function(i){"use strict";var e=(function(){var t=function(r,a,s,o,c,l,h,u,f,p){var g=0,m=0,x=u*s+h|0,d=x;for(g=u;g<p;++g,x+=s,d=x)for(m=h;m<f;++m,++d)a[d]=-4*r[d]+r[d+c]+r[d-c]+r[d+l]+r[d-l]},n=function(r,a,s,o,c,l,h){var u=-2*r[a]+r[a+o]+r[a-o],f=-2*r[a]+r[a+c]+r[a-c],p=r[a+l]+r[a-l]-r[a+h]-r[a-h],g=Math.sqrt((u-f)*(u-f)+4*p*p)|0;return Math.min(Math.abs(s-g),Math.abs(-(s+g)))};return{laplacian_threshold:30,min_eigen_value_threshold:25,detect:function(r,a,s){typeof s>"u"&&(s=5);var o=0,c=0,l=r.cols,h=r.rows,u=r.data,f=5,p=5*l|0,g=3+3*l|0,m=3-3*l|0,x=F.cache.get_buffer(l*h<<2),d=x.i32,_=0,y=0,v=0,b=0,S,E=0,w=this.laplacian_threshold,M=this.min_eigen_value_threshold,T=Math.max(5,s)|0,A=Math.max(3,s)|0,C=Math.min(l-5,l-s)|0,I=Math.min(h-3,h-s)|0;for(o=l*h;--o>=0;)d[o]=0;for(t(u,d,l,h,f,p,T,A,C,I),y=A*l+T|0,c=A;c<I;++c,y+=l)for(o=T,v=y;o<C;++o,++v)_=d[v],(_<-w&&_<d[v-1]&&_<d[v+1]&&_<d[v-l]&&_<d[v+l]&&_<d[v-l-1]&&_<d[v+l-1]&&_<d[v-l+1]&&_<d[v+l+1]||_>w&&_>d[v-1]&&_>d[v+1]&&_>d[v-l]&&_>d[v+l]&&_>d[v-l-1]&&_>d[v+l-1]&&_>d[v-l+1]&&_>d[v+l+1])&&(b=n(u,v,_,f,p,g,m),b>M&&(S=a[E],S.x=o,S.y=c,S.score=b,++E,++o,++v));return F.cache.put_buffer(x),E}}})();i.yape06=e})(F);(function(i){"use strict";var e=(function(){var t=function(o,c,l){var h=0,u,f;for(u=l,f=0;f<u;f++,h++)u=Math.sqrt(l*l-f*f)+.5|0,c[h]=u+o*f;for(u--;u<f&&u>=0;u--,h++)f=Math.sqrt(l*l-u*u)+.5|0,c[h]=u+o*f;for(;-u<f;u--,h++)f=Math.sqrt(l*l-u*u)+.5|0,c[h]=u+o*f;for(f--;f>=0;f--,h++)u=-Math.sqrt(l*l-f*f)-.5|0,c[h]=u+o*f;for(;f>u;f--,h++)u=-Math.sqrt(l*l-f*f)-.5|0,c[h]=u+o*f;for(u++;u<=0;u++,h++)f=-Math.sqrt(l*l-u*u)-.5|0,c[h]=u+o*f;for(;u<-f;u++,h++)f=-Math.sqrt(l*l-u*u)-.5|0,c[h]=u+o*f;for(f++;f<0;f++,h++)u=Math.sqrt(l*l-f*f)+.5|0,c[h]=u+o*f;return c[h]=c[0],c[h+1]=c[1],h},n=function(o,c,l){var h=0;return o[c+1]!=0&&h++,o[c-1]!=0&&h++,o[c+l]!=0&&h++,o[c+l+1]!=0&&h++,o[c+l-1]!=0&&h++,o[c-l]!=0&&h++,o[c-l+1]!=0&&h++,o[c-l-1]!=0&&h++,h},r=function(o,c,l,h,u){var f,p;if(l>0)for(c-=h*u,p=-u;p<=u;++p){for(f=-u;f<=u;++f)if(o[c+f]>l)return!1;c+=h}else for(c-=h*u,p=-u;p<=u;++p){for(f=-u;f<=u;++f)if(o[c+f]<l)return!1;c+=h}return!0},a=function(o,c,l,h,u,f,p,g){var m=0,x=0,d=p-1|0,_=0,y=0,v=0,b=0,S=0;if(_=o[c+f[x]],_<=u)if(_>=h)if(y=o[c+f[d]],y<=u)if(y>=h){l[c]=0;return}else if(d++,v=o[c+f[d]],v>u)if(d++,b=o[c+f[d]],b>u)S=3;else if(b<h)S=6;else{l[c]=0;return}else if(d++,b=o[c+f[d]],b>u)S=7;else if(b<h)S=2;else{l[c]=0;return}else if(d++,v=o[c+f[d]],v>u)if(d++,b=o[c+f[d]],b>u)S=3;else if(b<h)S=6;else{l[c]=0;return}else if(v<h)if(d++,b=o[c+f[d]],b>u)S=7;else if(b<h)S=2;else{l[c]=0;return}else{l[c]=0;return}else{if(y=o[c+f[d]],y>u){l[c]=0;return}if(d++,v=o[c+f[d]],v>u){l[c]=0;return}if(d++,b=o[c+f[d]],b>u){l[c]=0;return}S=1}else{if(y=o[c+f[d]],y<h){l[c]=0;return}if(d++,v=o[c+f[d]],v<h){l[c]=0;return}if(d++,b=o[c+f[d]],b<h){l[c]=0;return}S=0}for(x=1;x<=p;x++)switch(_=o[c+f[x]],S){case 0:if(_>u){if(v=b,d++,b=o[c+f[d]],b<h){l[c]=0;return}{m-=_+v,S=0;break}}if(_<h){if(v>u){l[c]=0;return}if(b>u){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b>u){l[c]=0;return}{m-=_+v,S=8;break}}if(v<=u){l[c]=0;return}if(b<=u){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{l[c]=0;return}case 1:if(_<h){if(v=b,d++,b=o[c+f[d]],b>u){l[c]=0;return}{m-=_+v,S=1;break}}if(_>u){if(v<h){l[c]=0;return}if(b<h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b<h){l[c]=0;return}{m-=_+v,S=9;break}}if(v>=h){l[c]=0;return}if(b>=h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b<h){m-=_+v,S=2;break}if(b>u){m-=_+v,S=7;break}{l[c]=0;return}case 2:if(_>u){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],_<h){if(b>u){l[c]=0;return}{m-=_+v,S=4;break}}if(b>u){m-=_+v,S=7;break}if(b<h){m-=_+v,S=2;break}{l[c]=0;return}case 3:if(_<h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],_>u){if(b<h){l[c]=0;return}{m-=_+v,S=5;break}}if(b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{l[c]=0;return}case 4:if(_>u){l[c]=0;return}if(_<h){if(v=b,d++,b=o[c+f[d]],b>u){l[c]=0;return}{m-=_+v,S=1;break}}if(b>=h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b<h){m-=_+v,S=2;break}if(b>u){m-=_+v,S=7;break}{l[c]=0;return}case 5:if(_<h){l[c]=0;return}if(_>u){if(v=b,d++,b=o[c+f[d]],b<h){l[c]=0;return}{m-=_+v,S=0;break}}if(b<=u){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{l[c]=0;return}case 7:if(_>u){l[c]=0;return}if(_<h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{l[c]=0;return}case 6:if(_>u){l[c]=0;return}if(_<h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b<h){m-=_+v,S=2;break}if(b>u){m-=_+v,S=7;break}{l[c]=0;return}case 8:if(_>u){if(b<h){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b<h){l[c]=0;return}{m-=_+v,S=9;break}}if(_<h){if(v=b,d++,b=o[c+f[d]],b>u){l[c]=0;return}{m-=_+v,S=1;break}}{l[c]=0;return}case 9:if(_<h){if(b>u){l[c]=0;return}if(v=b,d++,b=o[c+f[d]],b>u){l[c]=0;return}{m-=_+v,S=8;break}}if(_>u){if(v=b,d++,b=o[c+f[d]],b<h){l[c]=0;return}{m-=_+v,S=0;break}}{l[c]=0;return}default:break}l[c]=m+g*o[c]},s=(function(){function o(c,l,h){this.dirs=new Int32Array(1024),this.dirs_count=t(c,this.dirs,h)|0,this.scores=new Int32Array(c*l),this.radius=h|0}return o})();return{level_tables:[],tau:7,init:function(o,c,l,h){typeof h>"u"&&(h=1);var u;for(l=Math.min(l,7),l=Math.max(l,3),u=0;u<h;++u)this.level_tables[u]=new s(o>>u,c>>u,l)},detect:function(o,c,l){typeof l>"u"&&(l=4);var h=this.level_tables[0],u=h.radius|0,f=u-1|0,p=h.dirs,g=h.dirs_count|0,m=g>>1,x=o.data,d=o.cols|0,_=o.rows|0,y=d>>1,v=h.scores,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=this.tau|0,L=0,R,U=Math.max(u+1,l)|0,z=Math.max(u+1,l)|0,B=Math.min(d-u-2,d-l)|0,H=Math.min(_-u-2,_-l)|0;for(E=z*d+U|0,S=z;S<H;++S,E+=d)for(b=U,w=E;b<B;++b,++w)M=x[w]+I,T=x[w]-I,T<x[w+u]&&x[w+u]<M&&T<x[w-u]&&x[w-u]<M?v[w]=0:a(x,w,v,T,M,p,m,g);for(E=z*d+U|0,S=z;S<H;++S,E+=d)for(b=U,w=E;b<B;++b,++w)C=v[w],A=Math.abs(C),A<5?(++b,++w):n(v,w,d)>=3&&r(v,w,C,y,u)&&(R=c[L],R.x=b,R.y=S,R.score=A,++L,b+=f,w+=f);return L}}})();i.yape=e})(F);(function(i){"use strict";var e=(function(){var t=new Int32Array([8,-3,9,5,4,2,7,-12,-11,9,-8,2,7,-12,12,-13,2,-13,2,12,1,-7,1,6,-2,-10,-2,-4,-13,-13,-11,-8,-13,-3,-12,-9,10,4,11,9,-13,-8,-8,-9,-11,7,-9,12,7,7,12,6,-4,-5,-3,0,-13,2,-12,-3,-9,0,-7,5,12,-6,12,-1,-3,6,-2,12,-6,-13,-4,-8,11,-13,12,-8,4,7,5,1,5,-3,10,-3,3,-7,6,12,-8,-7,-6,-2,-2,11,-1,-10,-13,12,-8,10,-7,3,-5,-3,-4,2,-3,7,-10,-12,-6,11,5,-12,6,-7,5,-6,7,-1,1,0,4,-5,9,11,11,-13,4,7,4,12,2,-1,4,4,-4,-12,-2,7,-8,-5,-7,-10,4,11,9,12,0,-8,1,-13,-13,-2,-8,2,-3,-2,-2,3,-6,9,-4,-9,8,12,10,7,0,9,1,3,7,-5,11,-10,-13,-6,-11,0,10,7,12,1,-6,-3,-6,12,10,-9,12,-4,-13,8,-8,-12,-13,0,-8,-4,3,3,7,8,5,7,10,-7,-1,7,1,-12,3,-10,5,6,2,-4,3,-10,-13,0,-13,5,-13,-7,-12,12,-13,3,-11,8,-7,12,-4,7,6,-10,12,8,-9,-1,-7,-6,-2,-5,0,12,-12,5,-7,5,3,-10,8,-13,-7,-7,-4,5,-3,-2,-1,-7,2,9,5,-11,-11,-13,-5,-13,-1,6,0,-1,5,-3,5,2,-4,-13,-4,12,-9,-6,-9,6,-12,-10,-8,-4,10,2,12,-3,7,12,12,12,-7,-13,-6,5,-4,9,-3,4,7,-1,12,2,-7,6,-5,1,-13,11,-12,5,-3,7,-2,-6,7,-8,12,-7,-13,-7,-11,-12,1,-3,12,12,2,-6,3,0,-4,3,-2,-13,-1,-13,1,9,7,1,8,-6,1,-1,3,12,9,1,12,6,-1,-9,-1,3,-13,-13,-10,5,7,7,10,12,12,-5,12,9,6,3,7,11,5,-13,6,10,2,-12,2,3,3,8,4,-6,2,6,12,-13,9,-12,10,3,-8,4,-7,9,-11,12,-4,-6,1,12,2,-8,6,-9,7,-4,2,3,3,-2,6,3,11,0,3,-3,8,-8,7,8,9,3,-11,-5,-6,-4,-10,11,-5,10,-5,-8,-3,12,-10,5,-9,0,8,-1,12,-6,4,-6,6,-11,-10,12,-8,7,4,-2,6,7,-2,0,-2,12,-5,-8,-5,2,7,-6,10,12,-9,-13,-8,-8,-5,-13,-5,-2,8,-8,9,-13,-9,-11,-9,0,1,-8,1,-2,7,-4,9,1,-2,1,-1,-4,11,-6,12,-11,-12,-9,-6,4,3,7,7,12,5,5,10,8,0,-4,2,8,-9,12,-5,-13,0,7,2,12,-1,2,1,7,5,11,7,-9,3,5,6,-8,-13,-4,-8,9,-5,9,-3,-3,-4,-7,-3,-12,6,5,8,0,-7,6,-6,12,-13,6,-5,-2,1,-10,3,10,4,1,8,-4,-2,-2,2,-13,2,-12,12,12,-2,-13,0,-6,4,1,9,3,-6,-10,-3,-5,-3,-13,-1,1,7,5,12,-11,4,-2,5,-7,-13,9,-9,-5,7,1,8,6,7,-8,7,6,-7,-4,-7,1,-8,11,-7,-8,-13,6,-12,-8,2,4,3,9,10,-5,12,3,-6,-5,-6,7,8,-3,9,-8,2,-12,2,8,-11,-2,-10,3,-12,-13,-7,-9,-11,0,-10,-5,5,-3,11,8,-2,-13,-1,12,-1,-8,0,9,-13,-11,-12,-5,-10,-2,-10,11,-3,9,-2,-13,2,-3,3,2,-9,-13,-4,0,-4,6,-3,-10,-4,12,-2,-7,-6,-11,-4,9,6,-3,6,11,-13,11,-5,5,11,11,12,6,7,-5,12,-2,-1,12,0,7,-4,-8,-3,-2,-7,1,-6,7,-13,-12,-8,-13,-7,-2,-6,-8,-8,5,-6,-9,-5,-1,-4,5,-13,7,-8,10,1,5,5,-13,1,0,10,-13,9,12,10,-1,5,-8,10,-9,-1,11,1,-13,-9,-3,-6,2,-1,-10,1,12,-13,1,-8,-10,8,-11,10,-6,2,-13,3,-6,7,-13,12,-9,-10,-10,-5,-7,-10,-8,-8,-13,4,-6,8,5,3,12,8,-13,-4,2,-3,-3,5,-13,10,-12,4,-13,5,-1,-9,9,-4,3,0,3,3,-9,-12,1,-6,1,3,2,4,-8,-10,-10,-10,9,8,-13,12,12,-8,-12,-6,-5,2,2,3,7,10,6,11,-8,6,8,8,-12,-7,10,-6,5,-3,-9,-3,9,-1,-13,-1,5,-3,-7,-3,4,-8,-2,-8,3,4,2,12,12,2,-5,3,11,6,-9,11,-13,3,-1,7,12,11,-1,12,4,-3,0,-3,6,4,-11,4,12,2,-4,2,1,-10,-6,-8,1,-13,7,-11,1,-13,12,-11,-13,6,0,11,-13,0,-1,1,4,-13,3,-9,-2,-9,8,-6,-3,-13,-6,-8,-2,5,-9,8,10,2,7,3,-9,-1,-6,-1,-1,9,5,11,-2,11,-3,12,-8,3,0,3,5,-1,4,0,10,3,-6,4,5,-13,0,-10,5,5,8,12,11,8,9,9,-6,7,-4,8,-12,-10,4,-10,9,7,3,12,4,9,-7,10,-2,7,0,12,-2,-1,-6,0,-11]),n=new F.matrix_t(3,3,F.F32_t|F.C1_t),r=new F.matrix_t(32,32,F.U8_t|F.C1_t),a=function(s,o,c,l,h,u){var f=Math.cos(c),p=Math.sin(c);n.data[0]=f,n.data[1]=-p,n.data[2]=(-f+p)*u*.5+l,n.data[3]=p,n.data[4]=f,n.data[5]=(-p-f)*u*.5+h,F.imgproc.warp_affine(s,o,n,128)};return{describe:function(s,o,c,l){var h=32,u=0,f=0,p=0,g=0,m=0,x=0,d=0,_=0,y=s.data,v=s.cols,b=s.rows,S=r.data,E=528,w=0;l.type&F.U8_t?l.resize(h,c,1):(l.type=F.U8_t,l.cols=h,l.rows=c,l.channel=1,l.allocate());var M=l.data,T=0;for(u=0;u<c;++u){for(p=o[u].x,g=o[u].y,m=o[u].angle,a(s,r,m,p,g,32),w=0,f=0;f<h;++f)x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_=x<d|0,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<1,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<2,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<3,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<4,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<5,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<6,x=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(x<d)<<7,M[T+f]=_;T+=h}}}})();i.orb=e})(F);(function(i){"use strict";var e=(function(){var t=F.imgproc.scharr_derivatives;return{track:function(n,r,a,s,o,c,l,h,u,f){typeof l>"u"&&(l=30),typeof h>"u"&&(h=new Uint8Array(o)),typeof u>"u"&&(u=.01),typeof f>"u"&&(f=1e-4);var p=(c-1)*.5,g=c*c|0,m=g<<1,x=n.data,d=r.data,_=x[0].data,y=d[0].data,v=x[0].cols,b=x[0].rows,S=0,E=0,w=F.cache.get_buffer(g<<2),M=F.cache.get_buffer(m<<2),T=F.cache.get_buffer(b*(v<<1)<<2),A=new F.matrix_t(v,b,F.S32C2_t,T.data),C=w.i32,I=M.i32,L=T.i32,R=0,U=0,z=0,B=0,H=0,$=0,K=0,te=0,J=0,Z=0,re=0,Y=0,q=0,ce=0,se=0,he=0,ge=0,Xe=0,O=0,Fe=0,Ue=0,Ee=0,ve=0,Ge=0,ye=0,Oe=0,rt=0,Qe=0,N=0,P=0,W=0,ie=0,oe=0,ne=14,Ae=14,de=Ae-5,Ie=1<<de-1,we=1<<ne,fe=1<<Ae-1,_e=1/(1<<20),Le=0,Te=0,xe=0,Ne=0,k=0,ue=0,me=0,Me=0,le=0,ae=0,Ce=0,He=0,ct=11920929e-14;for(u*=u;Fe<o;++Fe)h[Fe]=1;var et=n.levels-1|0;for(Ge=et;Ge>=0;--Ge)for(K=1/(1<<Ge),S=v>>Ge,E=b>>Ge,R=S<<1,_=x[Ge].data,y=d[Ge].data,Qe=S-c|0,N=E-c|0,t(x[Ge],A),ye=0;ye<o;++ye){if(Fe=ye<<1,Ue=Fe+1,te=a[Fe]*K,J=a[Ue]*K,Ge==et?(Z=te,re=J):(Z=s[Fe]*2,re=s[Ue]*2),s[Fe]=Z,s[Ue]=re,te-=p,J-=p,he=te|0,ge=J|0,Ee=he<=rt|he>=Qe|ge<=rt|ge>=N,Ee!=0){Ge==0&&(h[ye]=0);continue}for(P=te-he,W=J-ge,Le=(1-P)*(1-W)*we+.5|0,Te=P*(1-W)*we+.5|0,xe=(1-P)*W*we+.5|0,Ne=we-Le-Te-xe,Me=0,le=0,ae=0,ve=0;ve<c;++ve)for(U=(ve+ge)*S+he|0,z=U<<1,B=ve*c|0,H=B<<1,Ee=0;Ee<c;++Ee,++U,++B,z+=2)k=_[U]*Le+_[U+1]*Te+_[U+S]*xe+_[U+S+1]*Ne,k=k+Ie>>de,ue=L[z]*Le+L[z+2]*Te+L[z+R]*xe+L[z+R+2]*Ne,ue=ue+fe>>Ae,me=L[z+1]*Le+L[z+3]*Te+L[z+R+1]*xe+L[z+R+3]*Ne,me=me+fe>>Ae,C[B]=k,I[H++]=ue,I[H++]=me,Me+=ue*ue,le+=ue*me,ae+=me*me;if(Me*=_e,le*=_e,ae*=_e,Ce=Me*ae-le*le,He=(ae+Me-Math.sqrt((Me-ae)*(Me-ae)+4*le*le))/m,He<f||Ce<ct){Ge==0&&(h[ye]=0);continue}for(Ce=1/Ce,Z-=p,re-=p,Y=0,q=0,Oe=0;Oe<l;++Oe){if(Xe=Z|0,O=re|0,Ee=Xe<=rt|Xe>=Qe|O<=rt|O>=N,Ee!=0){Ge==0&&(h[ye]=0);break}for(P=Z-Xe,W=re-O,Le=(1-P)*(1-W)*we+.5|0,Te=P*(1-W)*we+.5|0,xe=(1-P)*W*we+.5|0,Ne=we-Le-Te-xe,ie=0,oe=0,ve=0;ve<c;++ve)for($=(ve+O)*S+Xe|0,B=ve*c|0,H=B<<1,Ee=0;Ee<c;++Ee,++$,++B)k=y[$]*Le+y[$+1]*Te+y[$+S]*xe+y[$+S+1]*Ne,k=k+Ie>>de,k=k-C[B],ie+=k*I[H++],oe+=k*I[H++];if(ie*=_e,oe*=_e,ce=(le*oe-ae*ie)*Ce,se=(le*ie-Me*oe)*Ce,Z+=ce,re+=se,s[Fe]=Z+p,s[Ue]=re+p,ce*ce+se*se<=u)break;if(Oe>0&&Math.abs(ce+Y)<.01&&Math.abs(se+q)<.01){s[Fe]-=ce*.5,s[Ue]-=se*.5;break}Y=ce,q=se}}F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T)}}})();i.optical_flow_lk=e})(F);(function(i){"use strict";var e=(function(){var t=function(n,r){var a=n.width*.25+.5|0;return r.x<=n.x+a&&r.x>=n.x-a&&r.y<=n.y+a&&r.y>=n.y-a&&r.width<=n.width*1.5+.5|0&&r.width*1.5+.5|0>=n.width};return{edges_density:.07,detect_single_scale:function(n,r,a,s,o,c,l,h){var u=h.size[0]*l|0,f=h.size[1]*l|0,p=.5*l+1.5|0,g=p,m,x,d,_,y,v=o-u|0,b=c-f|0,S=o+1|0,E,w,M,T,A=1/(u*f),C,I,L,R,U,z,B,H=!0,$,K,te,J,Z,re,Y,q,ce,se,he,ge=0,Xe=u,O=f*S,Fe=O+u,Ue=u*f*255*this.edges_density|0,Ee=[];for(y=0;y<b;y+=g)for(ge=y*S,_=0;_<v;_+=p,ge+=p){if(w=n[ge]-n[ge+Xe]-n[ge+O]+n[ge+Fe],s&&(E=s[ge]-s[ge+Xe]-s[ge+O]+s[ge+Fe],E<Ue||w<20)){_+=p,ge+=p;continue}for(w*=A,M=(r[ge]-r[ge+Xe]-r[ge+O]+r[ge+Fe])*A-w*w,T=M>0?Math.sqrt(M):1,C=h.complexClassifiers,U=C.length,H=!0,m=0;m<U;++m){for(I=C[m],$=I.threshold,L=I.simpleClassifiers,z=L.length,K=0,x=0;x<z;++x){if(R=L[x],te=0,Z=R.features,B=Z.length,R.tilted===1)for(d=0;d<B;++d)J=Z[d],re=~~(_+J[0]*l)+~~(y+J[1]*l)*S,se=~~(J[2]*l),he=~~(J[3]*l),Y=se*S,q=he*S,te+=(a[re]-a[re+se+Y]-a[re-he+q]+a[re+se-he+Y+q])*J[4];else for(d=0;d<B;++d)J=Z[d],re=~~(_+J[0]*l)+~~(y+J[1]*l)*S,se=~~(J[2]*l),he=~~(J[3]*l),q=he*S,te+=(n[re]-n[re+se]-n[re+q]+n[re+q+se])*J[4];K+=te*A<R.threshold*T?R.left_val:R.right_val}if(K<$){H=!1;break}}H&&(Ee.push({x:_,y,width:u,height:f,neighbor:1,confidence:K}),_+=p,ge+=p)}return Ee},detect_multi_scale:function(n,r,a,s,o,c,l,h,u){typeof h>"u"&&(h=1.2),typeof u>"u"&&(u=1);for(var f=l.size[0],p=l.size[1],g=[];u*f<o&&u*p<c;)g=g.concat(this.detect_single_scale(n,r,a,s,o,c,u,l)),u*=h;return g},group_rectangles:function(n,r){typeof r>"u"&&(r=1);var a,s,o=n.length,c=[];for(a=0;a<o;++a)c[a]={parent:-1,element:n[a],rank:0};for(a=0;a<o;++a)if(c[a].element){for(var l=a;c[l].parent!=-1;)l=c[l].parent;for(s=0;s<o;++s)if(a!=s&&c[s].element&&t(c[a].element,c[s].element)){for(var h=s;c[h].parent!=-1;)h=c[h].parent;if(h!=l){c[l].rank>c[h].rank?c[h].parent=l:(c[l].parent=h,c[l].rank==c[h].rank&&c[h].rank++,l=h);for(var u,f=s;c[f].parent!=-1;)u=f,f=c[f].parent,c[u].parent=l;for(f=a;c[f].parent!=-1;)u=f,f=c[f].parent,c[u].parent=l}}}var p=[],g=0;for(a=0;a<o;a++){s=-1;var m=a;if(c[m].element){for(;c[m].parent!=-1;)m=c[m].parent;c[m].rank>=0&&(c[m].rank=~g++),s=~c[m].rank}p[a]=s}var x=[];for(a=0;a<g+1;++a)x[a]={neighbors:0,x:0,y:0,width:0,height:0,confidence:0};for(a=0;a<o;++a){var d=n[a],_=p[a];x[_].neighbors==0&&(x[_].confidence=d.confidence),++x[_].neighbors,x[_].x+=d.x,x[_].y+=d.y,x[_].width+=d.width,x[_].height+=d.height,x[_].confidence=Math.max(x[_].confidence,d.confidence)}var y=[];for(a=0;a<g;++a)o=x[a].neighbors,o>=r&&y.push({x:(x[a].x*2+o)/(2*o),y:(x[a].y*2+o)/(2*o),width:(x[a].width*2+o)/(2*o),height:(x[a].height*2+o)/(2*o),neighbors:x[a].neighbors,confidence:x[a].confidence});var v=[];for(o=y.length,a=0;a<o;++a){var d=y[a],b=!0;for(s=0;s<o;++s){var S=y[s],E=S.width*.25+.5|0;if(a!=s&&d.x>=S.x-E&&d.y>=S.y-E&&d.x+d.width<=S.x+S.width+E&&d.y+d.height<=S.y+S.height+E&&(S.neighbors>Math.max(3,d.neighbors)||d.neighbors<3)){b=!1;break}}b&&v.push(d)}return v}}})();i.haar=e})(F);(function(i){"use strict";var e=(function(){var t=function(r,a){var s=r.width*.25+.5|0;return a.x<=r.x+s&&a.x>=r.x-s&&a.y<=r.y+s&&a.y>=r.y-s&&a.width<=r.width*1.5+.5|0&&a.width*1.5+.5|0>=r.width},n=new F.pyramid_t(1);return{interval:4,scale:1.1486,next:5,scale_to:1,prepare_cascade:function(r){for(var a=r.stage_classifier.length,s=0;s<a;s++)for(var o=r.stage_classifier[s].feature,c=r.stage_classifier[s].count,l=r.stage_classifier[s]._feature=new Array(c),h=0;h<c;h++)l[h]={size:o[h].size,px:new Array(o[h].size),pz:new Array(o[h].size),nx:new Array(o[h].size),nz:new Array(o[h].size)}},build_pyramid:function(r,a,s,o){typeof o>"u"&&(o=4);var c=r.cols,l=r.rows,h=0,u=0,f=0,p=!1,g=r,m=r,x=F.U8_t|F.C1_t;this.interval=o,this.scale=Math.pow(2,1/(this.interval+1)),this.next=this.interval+1|0,this.scale_to=Math.log(Math.min(c/a,l/s))/Math.log(this.scale)|0;var d=(this.scale_to+this.next*2)*4|0;for(n.levels!=d&&(n.levels=d,n.data=new Array(d),p=!0,n.data[0]=r),h=1;h<=this.interval;++h)u=c/Math.pow(this.scale,h)|0,f=l/Math.pow(this.scale,h)|0,g=n.data[h<<2],(p||u!=g.cols||f!=g.rows)&&(n.data[h<<2]=new F.matrix_t(u,f,x),g=n.data[h<<2]),F.imgproc.resample(r,g,u,f);for(h=this.next;h<this.scale_to+this.next*2;++h)m=n.data[(h<<2)-(this.next<<2)],g=n.data[h<<2],u=m.cols>>1,f=m.rows>>1,(p||u!=g.cols||f!=g.rows)&&(n.data[h<<2]=new F.matrix_t(u,f,x),g=n.data[h<<2]),F.imgproc.pyrdown(m,g);for(h=this.next*2;h<this.scale_to+this.next*2;++h)m=n.data[(h<<2)-(this.next<<2)],u=m.cols>>1,f=m.rows>>1,g=n.data[(h<<2)+1],(p||u!=g.cols||f!=g.rows)&&(n.data[(h<<2)+1]=new F.matrix_t(u,f,x),g=n.data[(h<<2)+1]),F.imgproc.pyrdown(m,g,1,0),g=n.data[(h<<2)+2],(p||u!=g.cols||f!=g.rows)&&(n.data[(h<<2)+2]=new F.matrix_t(u,f,x),g=n.data[(h<<2)+2]),F.imgproc.pyrdown(m,g,0,1),g=n.data[(h<<2)+3],(p||u!=g.cols||f!=g.rows)&&(n.data[(h<<2)+3]=new F.matrix_t(u,f,x),g=n.data[(h<<2)+3]),F.imgproc.pyrdown(m,g,1,1);return n},detect:function(r,a){var s=this.interval,o=this.scale,c=this.next,l=this.scale_to,h=0,u=0,f=0,p=0,g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C,I,L,R,U,z=!0,B=!0,H=1,$=1,K=[0,1,0,1],te=[0,0,1,1],J=[],Z=r.data,re=1,Y=2,q=4,ce=[],se=[0,0,0],he=[0,0,0],ge=[0,0,0];for(h=0;h<l;h++){for(w=h<<2,M=Z[w+(c<<3)].cols-(a.width>>2),T=Z[w+(c<<3)].rows-(a.height>>2),he[0]=Z[w].cols*re,he[1]=Z[w+(c<<2)].cols*re,he[2]=Z[w+(c<<3)].cols*re,ge[0]=Z[w].cols*q-M*q,ge[1]=Z[w+(c<<2)].cols*Y-M*Y,ge[2]=Z[w+(c<<3)].cols*re-M*re,d=a.stage_classifier.length,u=0;u<d;u++)for(L=a.stage_classifier[u].feature,I=a.stage_classifier[u]._feature,_=a.stage_classifier[u].count,f=0;f<_;f++)for(R=I[f],U=L[f],y=U.size|0,x=0;x<y;x++)R.px[x]=U.px[x]*re+U.py[x]*he[U.pz[x]],R.pz[x]=U.pz[x],R.nx[x]=U.nx[x]*re+U.ny[x]*he[U.nz[x]],R.nz[x]=U.nz[x];for(ce[0]=Z[w].data,ce[1]=Z[w+(c<<2)].data,x=0;x<4;x++)for(ce[2]=Z[w+(c<<3)+x].data,se[0]=K[x]*Y+te[x]*(Z[w].cols*Y),se[1]=K[x]*re+te[x]*(Z[w+(c<<2)].cols*re),se[2]=0,m=0;m<T;m++){for(g=0;g<M;g++){for(A=0,z=!0,d=a.stage_classifier.length,u=0;u<d;u++){for(A=0,C=a.stage_classifier[u].alpha,I=a.stage_classifier[u]._feature,_=a.stage_classifier[u].count,f=0;f<_;f++)if(R=I[f],b=ce[R.pz[0]][se[R.pz[0]]+R.px[0]],S=ce[R.nz[0]][se[R.nz[0]]+R.nx[0]],b<=S)A+=C[f<<1];else{for(B=!0,y=R.size,E=1;E<y;E++){if(R.pz[E]>=0&&(v=ce[R.pz[E]][se[R.pz[E]]+R.px[E]],v<b)){if(v<=S){B=!1;break}b=v}if(R.nz[E]>=0&&(p=ce[R.nz[E]][se[R.nz[E]]+R.nx[E]],p>S)){if(b<=p){B=!1;break}S=p}}A+=B?C[(f<<1)+1]:C[f<<1]}if(A<a.stage_classifier[u].threshold){z=!1;break}}z&&(J.push({x:(g*4+K[x]*2)*H,y:(m*4+te[x]*2)*$,width:a.width*H,height:a.height*$,neighbor:1,confidence:A}),++g,se[0]+=q,se[1]+=Y,se[2]+=re),se[0]+=q,se[1]+=Y,se[2]+=re}se[0]+=ge[0],se[1]+=ge[1],se[2]+=ge[2]}H*=o,$*=o}return J},group_rectangles:function(r,a){typeof a>"u"&&(a=1);var s,o,c=r.length,l=[];for(s=0;s<c;++s)l[s]={parent:-1,element:r[s],rank:0};for(s=0;s<c;++s)if(l[s].element){for(var h=s;l[h].parent!=-1;)h=l[h].parent;for(o=0;o<c;++o)if(s!=o&&l[o].element&&t(l[s].element,l[o].element)){for(var u=o;l[u].parent!=-1;)u=l[u].parent;if(u!=h){l[h].rank>l[u].rank?l[u].parent=h:(l[h].parent=u,l[h].rank==l[u].rank&&l[u].rank++,h=u);for(var f,p=o;l[p].parent!=-1;)f=p,p=l[p].parent,l[f].parent=h;for(p=s;l[p].parent!=-1;)f=p,p=l[p].parent,l[f].parent=h}}}var g=[],m=0;for(s=0;s<c;s++){o=-1;var x=s;if(l[x].element){for(;l[x].parent!=-1;)x=l[x].parent;l[x].rank>=0&&(l[x].rank=~m++),o=~l[x].rank}g[s]=o}var d=[];for(s=0;s<m+1;++s)d[s]={neighbors:0,x:0,y:0,width:0,height:0,confidence:0};for(s=0;s<c;++s){var _=r[s],y=g[s];d[y].neighbors==0&&(d[y].confidence=_.confidence),++d[y].neighbors,d[y].x+=_.x,d[y].y+=_.y,d[y].width+=_.width,d[y].height+=_.height,d[y].confidence=Math.max(d[y].confidence,_.confidence)}var v=[];for(s=0;s<m;++s)c=d[s].neighbors,c>=a&&v.push({x:(d[s].x*2+c)/(2*c),y:(d[s].y*2+c)/(2*c),width:(d[s].width*2+c)/(2*c),height:(d[s].height*2+c)/(2*c),neighbors:d[s].neighbors,confidence:d[s].confidence});var b=[];for(c=v.length,s=0;s<c;++s){var _=v[s],S=!0;for(o=0;o<c;++o){var E=v[o],w=E.width*.25+.5|0;if(s!=o&&_.x>=E.x-w&&_.y>=E.y-w&&_.x+_.width<=E.x+E.width+w&&_.y+_.height<=E.y+E.height+w&&(E.neighbors>Math.max(3,_.neighbors)||_.neighbors<3)){S=!1;break}}S&&b.push(_)}return b}}})();i.bbf=e})(F);(function(i){"use strict";typeof ks>"u"||typeof ks.exports>"u"?window.jsfeat=i:ks.exports=i})(F)});var uf=oc(hf=>{var We=We||{};hf.CV=We;We.Image=function(i,e,t){this.width=i||0,this.height=e||0,this.data=t||[]};We.grayscale=function(i,e){for(var t=i.data,n=e.data,r=t.length,a=0,s=0;a<r;a+=4)n[s++]=t[a]*.299+t[a+1]*.587+t[a+2]*.114+.5&255;return e.width=i.width,e.height=i.height,e};We.threshold=function(i,e,t){var n=i.data,r=e.data,a=n.length,s=[],o;for(o=0;o<256;++o)s[o]=o<=t?0:255;for(o=0;o<a;++o)r[o]=s[n[o]];return e.width=i.width,e.height=i.height,e};We.adaptiveThreshold=function(i,e,t,n){var r=i.data,a=e.data,s=r.length,o=[],c;for(We.stackBoxBlur(i,e,t),c=0;c<768;++c)o[c]=c-255<=-n?255:0;for(c=0;c<s;++c)a[c]=o[r[c]-a[c]+255];return e.width=i.width,e.height=i.height,e};We.otsu=function(i){var e=i.data,t=e.length,n=[],r=0,a=0,s=0,o=0,c=0,l=0,h,u,f;for(f=0;f<256;++f)n[f]=0;for(f=0;f<t;++f)n[e[f]]++;for(f=0;f<256;++f)a+=n[f]*f;for(f=0;f<256;++f)if(o+=n[f],o!==0){if(c=t-o,c===0)break;s+=n[f]*f,h=s/o-(a-s)/c,u=o*c*h*h,u>l&&(l=u,r=f)}return r};We.stackBoxBlurMult=[1,171,205,293,57,373,79,137,241,27,391,357,41,19,283,265];We.stackBoxBlurShift=[0,9,10,11,9,12,10,11,12,9,13,13,10,9,13,13];We.BlurStack=function(){this.color=0,this.next=null};We.stackBoxBlur=function(i,e,t){var n=i.data,r=e.data,a=i.height,s=i.width,o=a-1,c=s-1,l=t+t+1,h=t+1,u=We.stackBoxBlurMult[t],f=We.stackBoxBlurShift[t],p,g,m,x,d,_,y,v,b,S;for(p=g=new We.BlurStack,S=1;S<l;++S)p=p.next=new We.BlurStack;for(p.next=g,d=0,b=0;b<a;++b){for(_=d,m=n[d],x=h*m,p=g,S=0;S<h;++S)p.color=m,p=p.next;for(S=1;S<h;++S)p.color=n[d+S],x+=p.color,p=p.next;for(p=g,v=0;v<s;++v)r[d++]=x*u>>>f,y=v+h,y=_+(y<c?y:c),x-=p.color-n[y],p.color=n[y],p=p.next}for(v=0;v<s;++v){for(d=v,_=d+s,m=r[d],x=h*m,p=g,S=0;S<h;++S)p.color=m,p=p.next;for(S=1;S<h;++S)p.color=r[_],x+=p.color,p=p.next,_+=s;for(p=g,b=0;b<a;++b)r[d]=x*u>>>f,y=b+h,y=v+(y<o?y:o)*s,x-=p.color-r[y],p.color=r[y],p=p.next,d+=s}return e};We.gaussianBlur=function(i,e,t,n){var r=We.gaussianKernel(n);return e.width=i.width,e.height=i.height,t.width=i.width,t.height=i.height,We.gaussianBlurFilter(i,t,r,!0),We.gaussianBlurFilter(t,e,r,!1),e};We.gaussianBlurFilter=function(i,e,t,n){var r=i.data,a=e.data,s=i.height,o=i.width,c=0,l=t.length>>1,h,u,f,p,g;for(f=0;f<s;++f)for(p=0;p<o;++p){for(u=0,g=-l;g<=l;++g)n?(h=c+g,(p+g<0||p+g>=o)&&(h=c)):(h=c+g*o,(f+g<0||f+g>=s)&&(h=c)),u+=t[l+g]*r[h];a[c++]=n?u:u+.5&255}return e};We.gaussianKernel=function(i){var e=[[1],[.25,.5,.25],[.0625,.25,.375,.25,.0625],[.03125,.109375,.21875,.28125,.21875,.109375,.03125]],t=[],n,r,a,s,o,c;if(i<=7&&i%2===1)t=e[i>>1];else{for(n=(i-1)*.5,r=.8+.3*(n-1),a=-.5/(r*r),s=0,c=0;c<i;++c)o=c-n,s+=t[c]=Math.exp(a*o*o);for(s=1/s,c=0;c<i;++c)t[c]*=s}return t};We.findContours=function(i,e){var t=i.width,n=i.height,r=[],a,s,o,c,l,h,u,f,p;for(a=We.binaryBorder(i,e),s=We.neighborhoodDeltas(t+2),o=t+3,l=1,f=0;f<n;++f,o+=2)for(p=0;p<t;++p,++o)c=a[o],c!==0&&(h=u=!1,c===1&&a[o-1]===0?h=!0:c>=1&&a[o+1]===0&&(u=!0),(h||u)&&(++l,r.push(We.borderFollowing(a,o,l,{x:p,y:f},u,s))));return r};We.borderFollowing=function(i,e,t,n,r,a){var s=[],o,c,l,h,u,f;s.hole=r,h=u=r?0:4;do if(h=h-1&7,o=e+a[h],i[o]!==0)break;while(h!==u);if(h===u)i[e]=-t,s.push({x:n.x,y:n.y});else for(c=e,f=h^4;;){u=h;do l=c+a[++h];while(i[l]===0);if(h&=7,h-1>>>0<u>>>0?i[c]=-t:i[c]===1&&(i[c]=t),s.push({x:n.x,y:n.y}),f=h,n.x+=We.neighborhood[h][0],n.y+=We.neighborhood[h][1],l===e&&c===o)break;c=l,h=h+4&7}return s};We.neighborhood=[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1],[1,1]];We.neighborhoodDeltas=function(i){for(var e=[],t=We.neighborhood.length,n=0;n<t;++n)e[n]=We.neighborhood[n][0]+We.neighborhood[n][1]*i;return e.concat(e)};We.approxPolyDP=function(i,e){var t={start_index:0,end_index:0},n={start_index:0,end_index:0},r=[],a=[],s=i.length,o,c,l,h,u,f,p,g,m,x,d;for(e*=e,d=0,m=0;m<3;++m)for(u=0,d=(d+n.start_index)%s,c=i[d],++d===s&&(d=0),x=1;x<s;++x)o=i[d],++d===s&&(d=0),p=o.x-c.x,g=o.y-c.y,h=p*p+g*g,h>u&&(u=h,n.start_index=x);for(u<=e?r.push({x:c.x,y:c.y}):(t.start_index=d,t.end_index=n.start_index+=t.start_index,n.start_index-=n.start_index>=s?s:0,n.end_index=t.start_index,n.end_index<n.start_index&&(n.end_index+=s),a.push({start_index:n.start_index,end_index:n.end_index}),a.push({start_index:t.start_index,end_index:t.end_index}));a.length!==0;){if(t=a.pop(),l=i[t.end_index%s],c=i[d=t.start_index%s],++d===s&&(d=0),t.end_index<=t.start_index+1)f=!0;else{for(u=0,p=l.x-c.x,g=l.y-c.y,m=t.start_index+1;m<t.end_index;++m)o=i[d],++d===s&&(d=0),h=Math.abs((o.y-c.y)*p-(o.x-c.x)*g),h>u&&(u=h,n.start_index=m);f=u*u<=e*(p*p+g*g)}f?r.push({x:c.x,y:c.y}):(n.end_index=t.end_index,t.end_index=n.start_index,a.push({start_index:n.start_index,end_index:n.end_index}),a.push({start_index:t.start_index,end_index:t.end_index}))}return r};We.warp=function(i,e,t,n){var r=i.data,a=e.data,s=i.width,o=i.height,c=0,l,h,u,f,p,g,m,x,d,_,y,v,b,S,E,w,M,T,A,C,I,L,R;for(b=We.getPerspectiveTransform(t,n-1),S=b[8],E=b[2],w=b[5],L=0;L<n;++L)for(S+=b[7],E+=b[1],w+=b[4],M=S,T=E,A=w,R=0;R<n;++R)M+=b[6],T+=b[0],A+=b[3],C=T/M,I=A/M,l=C>>>0,h=l===s-1?l:l+1,u=C-l,f=1-u,p=I>>>0,g=p===o-1?p:p+1,m=I-p,x=1-m,d=_=p*s,y=v=g*s,a[c++]=x*(f*r[d+l]+u*r[_+h])+m*(f*r[y+l]+u*r[v+h])&255;return e.width=n,e.height=n,e};We.getPerspectiveTransform=function(i,e){var t=We.square2quad(i);return t[0]/=e,t[1]/=e,t[3]/=e,t[4]/=e,t[6]/=e,t[7]/=e,t};We.square2quad=function(i){var e=[],t,n,r,a,s,o,c;return t=i[0].x-i[1].x+i[2].x-i[3].x,n=i[0].y-i[1].y+i[2].y-i[3].y,t===0&&n===0?(e[0]=i[1].x-i[0].x,e[1]=i[2].x-i[1].x,e[2]=i[0].x,e[3]=i[1].y-i[0].y,e[4]=i[2].y-i[1].y,e[5]=i[0].y,e[6]=0,e[7]=0,e[8]=1):(r=i[1].x-i[2].x,a=i[3].x-i[2].x,s=i[1].y-i[2].y,o=i[3].y-i[2].y,c=r*o-a*s,e[6]=(t*o-a*n)/c,e[7]=(r*n-t*s)/c,e[8]=1,e[0]=i[1].x-i[0].x+e[6]*i[1].x,e[1]=i[3].x-i[0].x+e[7]*i[3].x,e[2]=i[0].x,e[3]=i[1].y-i[0].y+e[6]*i[1].y,e[4]=i[3].y-i[0].y+e[7]*i[3].y,e[5]=i[0].y),e};We.isContourConvex=function(i){var e=0,t=!0,n=i.length,r=0,a=0,s,o,c,l,h,u,f,p;for(o=i[n-1],s=i[0],h=s.x-o.x,u=s.y-o.y;r<n;++r){if(++a===n&&(a=0),o=s,s=i[a],f=s.x-o.x,p=s.y-o.y,c=f*u,l=p*h,e|=l>c?1:l<c?2:3,e===3){t=!1;break}h=f,u=p}return t};We.perimeter=function(i){for(var e=i.length,t=0,n=e-1,r=0,a,s;t<e;n=t++)a=i[t].x-i[n].x,s=i[t].y-i[n].y,r+=Math.sqrt(a*a+s*s);return r};We.minEdgeLength=function(i){for(var e=i.length,t=0,n=e-1,r=1/0,a,s,o;t<e;n=t++)s=i[t].x-i[n].x,o=i[t].y-i[n].y,a=s*s+o*o,a<r&&(r=a);return Math.sqrt(r)};We.countNonZero=function(i,e){var t=i.data,n=e.height,r=e.width,a=e.x+e.y*i.width,s=i.width-r,o=0,c,l;for(c=0;c<n;++c){for(l=0;l<r;++l)t[a++]!==0&&++o;a+=s}return o};We.binaryBorder=function(i,e){var t=i.data,n=i.height,r=i.width,a=0,s=0,o,c;for(c=-2;c<r;++c)e[s++]=0;for(o=0;o<n;++o){for(e[s++]=0,c=0;c<r;++c)e[s++]=t[a++]===0?0:1;e[s++]=0}for(c=-2;c<r;++c)e[s++]=0;return e}});var ff=oc(Ul=>{var ht={},Bt=Ul.CV||uf().CV;Ul.AR=ht;ht.DICTIONARIES={ARUCO:{nBits:25,tau:3,codeList:[17318416,17318423,17318409,17318414,17318640,17318647,17318633,17318638,17318192,17318199,17318185,17318190,17318352,17318359,17318345,17318350,17325584,17325591,17325577,17325582,17325808,17325815,17325801,17325806,17325360,17325367,17325353,17325358,17325520,17325527,17325513,17325518,17311248,17311255,17311241,17311246,17311472,17311479,17311465,17311470,17311024,17311031,17311017,17311022,17311184,17311191,17311177,17311182,17316368,17316375,17316361,17316366,17316592,17316599,17316585,17316590,17316144,17316151,17316137,17316142,17316304,17316311,17316297,17316302,17547792,17547799,17547785,17547790,17548016,17548023,17548009,17548014,17547568,17547575,17547561,17547566,17547728,17547735,17547721,17547726,17554960,17554967,17554953,17554958,17555184,17555191,17555177,17555182,17554736,17554743,17554729,17554734,17554896,17554903,17554889,17554894,17540624,17540631,17540617,17540622,17540848,17540855,17540841,17540846,17540400,17540407,17540393,17540398,17540560,17540567,17540553,17540558,17545744,17545751,17545737,17545742,17545968,17545975,17545961,17545966,17545520,17545527,17545513,17545518,17545680,17545687,17545673,17545678,17089040,17089047,17089033,17089038,17089264,17089271,17089257,17089262,17088816,17088823,17088809,17088814,17088976,17088983,17088969,17088974,17096208,17096215,17096201,17096206,17096432,17096439,17096425,17096430,17095984,17095991,17095977,17095982,17096144,17096151,17096137,17096142,17081872,17081879,17081865,17081870,17082096,17082103,17082089,17082094,17081648,17081655,17081641,17081646,17081808,17081815,17081801,17081806,17086992,17086999,17086985,17086990,17087216,17087223,17087209,17087214,17086768,17086775,17086761,17086766,17086928,17086935,17086921,17086926,17252880,17252887,17252873,17252878,17253104,17253111,17253097,17253102,17252656,17252663,17252649,17252654,17252816,17252823,17252809,17252814,17260048,17260055,17260041,17260046,17260272,17260279,17260265,17260270,17259824,17259831,17259817,17259822,17259984,17259991,17259977,17259982,17245712,17245719,17245705,17245710,17245936,17245943,17245929,17245934,17245488,17245495,17245481,17245486,17245648,17245655,17245641,17245646,17250832,17250839,17250825,17250830,17251056,17251063,17251049,17251054,17250608,17250615,17250601,17250606,17250768,17250775,17250761,17250766,24658448,24658455,24658441,24658446,24658672,24658679,24658665,24658670,24658224,24658231,24658217,24658222,24658384,24658391,24658377,24658382,24665616,24665623,24665609,24665614,24665840,24665847,24665833,24665838,24665392,24665399,24665385,24665390,24665552,24665559,24665545,24665550,24651280,24651287,24651273,24651278,24651504,24651511,24651497,24651502,24651056,24651063,24651049,24651054,24651216,24651223,24651209,24651214,24656400,24656407,24656393,24656398,24656624,24656631,24656617,24656622,24656176,24656183,24656169,24656174,24656336,24656343,24656329,24656334,24887824,24887831,24887817,24887822,24888048,24888055,24888041,24888046,24887600,24887607,24887593,24887598,24887760,24887767,24887753,24887758,24894992,24894999,24894985,24894990,24895216,24895223,24895209,24895214,24894768,24894775,24894761,24894766,24894928,24894935,24894921,24894926,24880656,24880663,24880649,24880654,24880880,24880887,24880873,24880878,24880432,24880439,24880425,24880430,24880592,24880599,24880585,24880590,24885776,24885783,24885769,24885774,24886e3,24886007,24885993,24885998,24885552,24885559,24885545,24885550,24885712,24885719,24885705,24885710,24429072,24429079,24429065,24429070,24429296,24429303,24429289,24429294,24428848,24428855,24428841,24428846,24429008,24429015,24429001,24429006,24436240,24436247,24436233,24436238,24436464,24436471,24436457,24436462,24436016,24436023,24436009,24436014,24436176,24436183,24436169,24436174,24421904,24421911,24421897,24421902,24422128,24422135,24422121,24422126,24421680,24421687,24421673,24421678,24421840,24421847,24421833,24421838,24427024,24427031,24427017,24427022,24427248,24427255,24427241,24427246,24426800,24426807,24426793,24426798,24426960,24426967,24426953,24426958,24592912,24592919,24592905,24592910,24593136,24593143,24593129,24593134,24592688,24592695,24592681,24592686,24592848,24592855,24592841,24592846,24600080,24600087,24600073,24600078,24600304,24600311,24600297,24600302,24599856,24599863,24599849,24599854,24600016,24600023,24600009,24600014,24585744,24585751,24585737,24585742,24585968,24585975,24585961,24585966,24585520,24585527,24585513,24585518,24585680,24585687,24585673,24585678,24590864,24590871,24590857,24590862,24591088,24591095,24591081,24591086,24590640,24590647,24590633,24590638,24590800,24590807,24590793,24590798,9978384,9978391,9978377,9978382,9978608,9978615,9978601,9978606,9978160,9978167,9978153,9978158,9978320,9978327,9978313,9978318,9985552,9985559,9985545,9985550,9985776,9985783,9985769,9985774,9985328,9985335,9985321,9985326,9985488,9985495,9985481,9985486,9971216,9971223,9971209,9971214,9971440,9971447,9971433,9971438,9970992,9970999,9970985,9970990,9971152,9971159,9971145,9971150,9976336,9976343,9976329,9976334,9976560,9976567,9976553,9976558,9976112,9976119,9976105,9976110,9976272,9976279,9976265,9976270,10207760,10207767,10207753,10207758,10207984,10207991,10207977,10207982,10207536,10207543,10207529,10207534,10207696,10207703,10207689,10207694,10214928,10214935,10214921,10214926,10215152,10215159,10215145,10215150,10214704,10214711,10214697,10214702,10214864,10214871,10214857,10214862,10200592,10200599,10200585,10200590,10200816,10200823,10200809,10200814,10200368,10200375,10200361,10200366,10200528,10200535,10200521,10200526,10205712,10205719,10205705,10205710,10205936,10205943,10205929,10205934,10205488,10205495,10205481,10205486,10205648,10205655,10205641,10205646,9749008,9749015,9749001,9749006,9749232,9749239,9749225,9749230,9748784,9748791,9748777,9748782,9748944,9748951,9748937,9748942,9756176,9756183,9756169,9756174,9756400,9756407,9756393,9756398,9755952,9755959,9755945,9755950,9756112,9756119,9756105,9756110,9741840,9741847,9741833,9741838,9742064,9742071,9742057,9742062,9741616,9741623,9741609,9741614,9741776,9741783,9741769,9741774,9746960,9746967,9746953,9746958,9747184,9747191,9747177,9747182,9746736,9746743,9746729,9746734,9746896,9746903,9746889,9746894,9912848,9912855,9912841,9912846,9913072,9913079,9913065,9913070,9912624,9912631,9912617,9912622,9912784,9912791,9912777,9912782,9920016,9920023,9920009,9920014,9920240,9920247,9920233,9920238,9919792,9919799,9919785,9919790,9919952,9919959,9919945,9919950,9905680,9905687,9905673,9905678,9905904,9905911,9905897,9905902,9905456,9905463,9905449,9905454,9905616,9905623,9905609,9905614,9910800,9910807,9910793,9910798,9911024,9911031,9911017,9911022,9910576,9910583,9910569,9910574,9910736,9910743,9910729,9910734,15221264,15221271,15221257,15221262,15221488,15221495,15221481,15221486,15221040,15221047,15221033,15221038,15221200,15221207,15221193,15221198,15228432,15228439,15228425,15228430,15228656,15228663,15228649,15228654,15228208,15228215,15228201,15228206,15228368,15228375,15228361,15228366,15214096,15214103,15214089,15214094,15214320,15214327,15214313,15214318,15213872,15213879,15213865,15213870,15214032,15214039,15214025,15214030,15219216,15219223,15219209,15219214,15219440,15219447,15219433,15219438,15218992,15218999,15218985,15218990,15219152,15219159,15219145,15219150,15450640,15450647,15450633,15450638,15450864,15450871,15450857,15450862,15450416,15450423,15450409,15450414,15450576,15450583,15450569,15450574,15457808,15457815,15457801,15457806,15458032,15458039,15458025,15458030,15457584,15457591,15457577,15457582,15457744,15457751,15457737,15457742,15443472,15443479,15443465,15443470,15443696,15443703,15443689,15443694,15443248,15443255,15443241,15443246,15443408,15443415,15443401,15443406,15448592,15448599,15448585,15448590,15448816,15448823,15448809,15448814,15448368,15448375,15448361,15448366,15448528,15448535,15448521,15448526,14991888,14991895,14991881,14991886,14992112,14992119,14992105,14992110,14991664,14991671,14991657,14991662,14991824,14991831,14991817,14991822,14999056,14999063,14999049,14999054,14999280,14999287,14999273,14999278,14998832,14998839,14998825,14998830,14998992,14998999,14998985,14998990,14984720,14984727,14984713,14984718,14984944,14984951,14984937,14984942,14984496,14984503,14984489,14984494,14984656,14984663,14984649,14984654,14989840,14989847,14989833,14989838,14990064,14990071,14990057,14990062,14989616,14989623,14989609,14989614,14989776,14989783,14989769,14989774,15155728,15155735,15155721,15155726,15155952,15155959,15155945,15155950,15155504,15155511,15155497,15155502,15155664,15155671,15155657,15155662,15162896,15162903,15162889,15162894,15163120,15163127,15163113,15163118,15162672,15162679,15162665,15162670,15162832,15162839,15162825,15162830,15148560,15148567,15148553,15148558,15148784,15148791,15148777,15148782,15148336,15148343,15148329,15148334,15148496,15148503,15148489,15148494,15153680,15153687,15153673,15153678,15153904,15153911,15153897,15153902,15153456,15153463,15153449,15153454,15153616,15153623,15153609]},ARUCO_MIP_36h12:{nBits:36,tau:12,codeList:[56562524317,25770931429,4839161458,68596624564,35931143241,48420814492,29449387539,22088012831,150160643,38290206414,63018100589,7237360708,48463388455,12429895739,32398847912,10690557310,36811505649,20424594438,51348452625,59082132829,4789649285,6074601013,60833300223,17865158156,38878348407,9422290067,52530265596,1112263881,11282798128,31716556182,55939809049,65378188640,53364103696,16135388261,10585857635,18405277539,58620300626,16314326873,45976886702,36730781048,49079839777,48251450950,9367376904,46270871306,45811842918,20579384461,24858916784,45800689157,1885099856,46307169374,30966095476,37785816804,61277293828,48822885856,10217422095,64915480245,43389267094,6254111746,8290563862,37342276841,28460125290,3495333372,6758227551,7209929928,55814160128,56029470330,36738889758,18344320185,58975059075,44171881969,49170624125,3264591167,65657841412,41180650537,42494701445,36108643611,34639993860,28659990498,26930865685,15452591512,7682723690,52184653157,35325736853,15770954845,14355922747,3586151781,12705066820,36172812353,26860166751,55306861815,4458230846,52097670290,14416739556,18680720626,63503185964,21886004944,12308700311,12349350212,17960603545,41482020135,38252944768,36805791540,10164380688,9551813940,38630526064,39745661296,34997908492,4238126902,28053085457,30473796616,4054545961,43846990872,20404992582,8671648998,46543146295,35647704329,17739867588,36459700136,32297088841,21060713596,51319791578,58119572901,9474224e3,14900282644,46136470867,14594576121,19808283810,1010425331,53297363037,24692637543,26359373345,46113281484,15179644549,58533795373,4434812905,20743912811,31920827745,42332552509,64106723953,61987860015,18286833283,49956032501,13203889835,29235312165,36521555341,37903965709,11787234849,57448344684,18958239524,36489129683,17809534842,32896732754,31847577168,41236569844,33564302914,51585414251,39285898823,8882101696,42729360772,251636777,33075363724,27518016937,55852068415,7734342848,40004287547,66652317552,15292841334,14569959493,55326630930,32846929320,5603651436,25389875160,48026662697,918846935,49642306667,3924358743,57089912602,36525866802,19258047537,15798762340,29623485812,13931892113,11469315373,37306662699,61910613086,30606478781,46814571538,4917445926,4439324737,60918689504,47457428851,68021616262,18332513560,51148727658,27928255740,46173761192,40760335900,7855435272,7001299726,61833121153,43896074151,14605260403,62541610373,12393639381,37350739731,66194071346,18666749070,12382112924,1680236413,16493370640,6059486961,16751996745,21543890275,7001355285,27046496066,2804870197,8337874016,45455359079,65272880397,9060569084,60159882672,20975334688,45716885065,60604533827,8739419880,35574477989,42573002072,11905513436,39802521107,35050605614,81139249,55923865609,42972972333,38492698169,54935698999,54512761978,67740646995,41511353392,50981879100,60163858300,20282826672,49415583287,13921455465,4465851981,53900345171,59632123755,19009048020,13643781953,30188444676,20762705568]}};ht.Dictionary=function(i){this.codes={},this.codeList=[],this.tau=0,this._initialize(i)};ht.Dictionary.prototype._initialize=function(i){this.codes={},this.codeList=[],this.tau=0,this.nBits=0,this.markSize=0,this.dicName=i;var e=ht.DICTIONARIES[i];if(!e)throw'The dictionary "'+i+'" is not recognized.';this.nBits=e.nBits,this.markSize=Math.sqrt(e.nBits)+2;for(var t=0;t<e.codeList.length;t++){var n=null;if(typeof e.codeList[t]=="number"&&(n=this._hex2bin(e.codeList[t],e.nBits)),typeof e.codeList[t]=="string"&&(n=this._hex2bin(parseInt(e.codeList[t],16),e.nBits)),Array.isArray(e.codeList[t])&&(n=this._bytes2bin(e.codeList[t],e.nBits)),n===null)throw"Invalid code "+t+" in dictionary "+i+": "+JSON.stringify(e.codeList[t]);if(n.length!=e.nBits)throw"The code "+t+" in dictionary "+i+" is not "+e.nBits+" bits long but "+n.length+": "+n;this.codeList.push(n),this.codes[n]={id:t}}this.tau=e.tau||this._calculateTau()};ht.Dictionary.prototype.find=function(i){var e="",t,n;for(t=0;t<i.length;t++){var r=i[t];for(n=0;n<r.length;n++)e+=r[n]}var a=this.codes[e];if(a)return{id:a.id,distance:0};for(t=0;t<this.codeList.length;t++){var s=this.codeList[t],o=this._hammingDistance(e,s);this._hammingDistance(e,s)<this.tau&&(!a||a.distance>o)&&(a={id:this.codes[s].id,distance:o})}return a};ht.Dictionary.prototype._hex2bin=function(i,e){return i.toString(2).padStart(e,"0")};ht.Dictionary.prototype._bytes2bin=function(i,e){var t="",n;for(n of i)t+=n.toString(2).padStart(t.length+8>e?e-t.length:8,"0");return t};ht.Dictionary.prototype._hammingDistance=function(i,e){if(i.length!=e.length)throw"Hamming distance calculation require inputs of the same length";var t=0,n;for(n=0;n<i.length;n++)i[n]!==e[n]&&(t+=1);return t};ht.Dictionary.prototype._calculateTau=function(){for(var i=Number.MAX_VALUE,e=0;e<this.codeList.length;e++)for(var t=e+1;t<this.codeList.length;t++){var n=this._hammingDistance(this.codeList[e],this.codeList[t]);i=n<i?n:i}return i};ht.Dictionary.prototype.generateSVG=function(i){var e=this.codeList[i];if(e==null)throw'The id "'+i+'" is not valid for the dictionary "'+this.dicName+'". ID must be between 0 and '+(this.codeList.length-1)+" included.";var t=this.markSize-2,n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(t+4)+" "+(t+4)+'">';n+='<rect x="0" y="0" width="'+(t+4)+'" height="'+(t+4)+'" fill="white"/>',n+='<rect x="1" y="1" width="'+(t+2)+'" height="'+(t+2)+'" fill="black"/>';for(var r=0;r<t;r++)for(var a=0;a<t;a++)e[r*t+a]=="1"&&(n+='<rect x="'+(a+2)+'" y="'+(r+2)+'" width="1" height="1" fill="white"/>');return n+="</svg>",n};ht.Marker=function(i,e,t){this.id=i,this.corners=e,this.hammingDistance=t};ht.Detector=function(i){i=i||{},this.grey=new Bt.Image,this.thres=new Bt.Image,this.homography=new Bt.Image,this.binary=[],this.contours=[],this.polys=[],this.candidates=[],i.dictionaryName=i.dictionaryName||"ARUCO_MIP_36h12",this.dictionary=new ht.Dictionary(i.dictionaryName),this.dictionary.tau=i.maxHammingDistance!=null?i.maxHammingDistance:this.dictionary.tau};ht.Detector.prototype.detectImage=function(i,e,t){return this.detect({width:i,height:e,data:t})};ht.Detector.prototype.detectStreamInit=function(i,e,t){this.streamConfig={},this.streamConfig.width=i,this.streamConfig.height=e,this.streamConfig.imageSize=i*e*4,this.streamConfig.index=0,this.streamConfig.imageData=new Uint8ClampedArray(this.streamConfig.imageSize),this.streamConfig.callback=t||function(n,r){}};ht.Detector.prototype.detectStream=function(i){for(var e=0;e<i.length;e++)if(this.streamConfig.imageData[this.streamConfig.index]=i[e],this.streamConfig.index=(this.streamConfig.index+1)%this.streamConfig.imageSize,this.streamConfig.index==0){var t={width:this.streamConfig.width,height:this.streamConfig.height,data:this.streamConfig.imageData},n=this.detect(t);this.streamConfig.callback(t,n)}};ht.Detector.prototype.detectMJPEGStreamInit=function(i,e,t,n){this.mjpeg={decoderFn:n,chunks:[],SOI:[255,216],EOI:[255,217]},this.detectStreamInit(i,e,t)};ht.Detector.prototype.detectMJPEGStream=function(i){var e=i.findIndex(function(s,o,c){return this.mjpeg.EOI[0]==s&&c.length>o+1&&this.mjpeg.EOI[1]==c[o+1]}),t=i.findIndex(function(s,o,c){return this.mjpeg.SOI[0]==s&&c.length>o+1&&this.mjpeg.SOI[1]==c[o+1]});if(e===-1)this.mjpeg.chunks.push(i);else{var n=i.slice(0,e+2);if(n.length&&this.mjpeg.chunks.push(n),this.mjpeg.chunks.length){var r=this.mjpeg.chunks.flat(),a=this.mjpeg.decoderFn(r);this.detectStream(a)}this.mjpeg.chunks=[]}t>-1&&(this.mjpeg.chunks=[],this.mjpeg.chunks.push(i.slice(t)))};ht.Detector.prototype.detect=function(i){return Bt.grayscale(i,this.grey),Bt.adaptiveThreshold(this.grey,this.thres,2,7),this.contours=Bt.findContours(this.thres,this.binary),this.candidates=this.findCandidates(this.contours,i.width*.01,.05,10),this.candidates=this.clockwiseCorners(this.candidates),this.candidates=this.notTooNear(this.candidates,10),this.findMarkers(this.grey,this.candidates,49)};ht.Detector.prototype.findCandidates=function(i,e,t,n){var r=[],a=i.length,s,o,c;for(this.polys=[],c=0;c<a;++c)s=i[c],s.length>=e&&(o=Bt.approxPolyDP(s,s.length*t),this.polys.push(o),o.length===4&&Bt.isContourConvex(o)&&Bt.minEdgeLength(o)>=n&&r.push(o));return r};ht.Detector.prototype.clockwiseCorners=function(i){var e=i.length,t,n,r,a,s,o;for(o=0;o<e;++o)t=i[o][1].x-i[o][0].x,r=i[o][1].y-i[o][0].y,n=i[o][2].x-i[o][0].x,a=i[o][2].y-i[o][0].y,t*a-r*n<0&&(s=i[o][1],i[o][1]=i[o][3],i[o][3]=s);return i};ht.Detector.prototype.notTooNear=function(i,e){var t=[],n=i.length,r,a,s,o,c,l;for(o=0;o<n;++o)for(c=o+1;c<n;++c){for(r=0,l=0;l<4;++l)a=i[o][l].x-i[c][l].x,s=i[o][l].y-i[c][l].y,r+=a*a+s*s;r/4<e*e&&(Bt.perimeter(i[o])<Bt.perimeter(i[c])?i[o].tooNear=!0:i[c].tooNear=!0)}for(o=0;o<n;++o)i[o].tooNear||t.push(i[o]);return t};ht.Detector.prototype.findMarkers=function(i,e,t){var n=[],r=e.length,a,s,o;for(o=0;o<r;++o)a=e[o],Bt.warp(i,this.homography,a,t),Bt.threshold(this.homography,this.homography,Bt.otsu(this.homography)),s=this.getMarker(this.homography,a),s&&n.push(s);return n};ht.Detector.prototype.getMarker=function(i,e){var t=this.dictionary.markSize,n=i.width/t>>>0,r=n*n>>1,a=[],s=[],o,c,l,h;for(l=0;l<t;++l)for(c=l===0||t-1===l?1:t-1,h=0;h<t;h+=c)if(o={x:h*n,y:l*n,width:n,height:n},Bt.countNonZero(i,o)>r)return null;for(l=0;l<t-2;++l)for(a[l]=[],h=0;h<t-2;++h)o={x:(h+1)*n,y:(l+1)*n,width:n,height:n},a[l][h]=Bt.countNonZero(i,o)>r?1:0;s[0]=a;var u=null,f=0;for(l=0;l<4;l++){var p=this.dictionary.find(s[l]);if(p&&(u===null||p.distance<u.distance)&&(u=p,f=l,u.distance===0))break;s[l+1]=this.rotate(s[l])}return u?new ht.Marker(u.id,this.rotate2(e,4-f),u.distance):null};ht.Detector.prototype.rotate=function(i){var e=[],t=i.length,n,r;for(n=0;n<t;++n)for(e[n]=[],r=0;r<i[n].length;++r)e[n][r]=i[i[n].length-r-1][n];return e};ht.Detector.prototype.rotate2=function(i,e){var t=[],n=i.length,r;for(r=0;r<n;++r)t[r]=i[(e+r)%n];return t}});var qt=Ql(eh(),1);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lh=0,qc=1,Dh=2;var Yc=1,Uh=2,Pn=3,Xn=0,Xt=1,Ln=2,Jn=0,wi=1,Zc=2,Jc=3,$c=4,Nh=5,oi=100,Fh=101,Oh=102,Bh=103,zh=104,kh=200,Vh=201,Hh=202,Gh=203,ma=204,xa=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,jh=214,qa=0,Ya=1,Za=2,Ti=3,Ja=4,$a=5,Ka=6,ja=7,Kc=0,Qh=1,eu=2,$n=0,tu=1,nu=2,iu=3,ru=4,su=5,au=6,ou=7;var jc=300,Li=301,Di=302,Qa=303,eo=304,Ts=306,ga=1e3,ai=1001,_a=1002,Zt=1003,cu=1004;var Es=1005;var tn=1006,to=1007;var ui=1008;var Mn=1009,Qc=1010,el=1011,br=1012,no=1013,fi=1014,Sn=1015,Mr=1016,io=1017,ro=1018,Sr=1020,tl=35902,nl=35899,il=1021,rl=1022,fn=1023,lr=1026,wr=1027,so=1028,ao=1029,sl=1030,oo=1031;var co=1033,As=33776,Cs=33777,Rs=33778,Is=33779,lo=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,xo=37496,go=37808,_o=37809,vo=37810,yo=37811,bo=37812,Mo=37813,So=37814,wo=37815,To=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Io=37821,Po=36492,Lo=36494,Do=36495,Uo=36283,No=36284,Fo=36285,Oo=36286;var qr=2300,va=2301,pa=2302,Nc=2400,Fc=2401,Oc=2402;var lu=3200,hu=3201;var al=0,uu=1,Kn="",Pt="srgb",Ei="srgb-linear",Yr="linear",st="srgb";var Si=7680;var Bc=519,fu=512,du=513,pu=514,ol=515,mu=516,xu=517,gu=518,_u=519,zc=35044;var cl="300 es",bn=2e3,Zr=2001;var qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,ar=Math.PI/180,hr=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function Yf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Zf(i,e,t){return i!==e?(t-i)/(e-i):0}function Gr(i,e,t){return(1-t)*i+t*e}function Jf(i,e,t,n){return Gr(i,e,1-Math.exp(-t*n))}function $f(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function Kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ed(i,e){return i+Math.random()*(e-i)}function td(i){return i*(.5-Math.random())}function nd(i){i!==void 0&&(th=i);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function id(i){return i*ar}function rd(i){return i*hr}function sd(i){return(i&i-1)===0&&i!==0}function ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cd(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),f=s((e-n)/2),p=a((n-e)/2),g=s((n-e)/2);switch(r){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function sr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bo={DEG2RAD:ar,RAD2DEG:hr,generateUUID:Ui,clamp:$e,euclideanModulo:ll,mapLinear:Yf,inverseLerp:Zf,lerp:Gr,damp:Jf,pingpong:$f,smoothstep:Kf,smootherstep:jf,randInt:Qf,randFloat:ed,randFloatSpread:td,seededRandom:nd,degToRad:id,radToDeg:rd,isPowerOfTwo:sd,ceilPowerOfTwo:ad,floorPowerOfTwo:od,setQuaternionFromProperEuler:cd,normalize:Gt,denormalize:sr},Pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=a[s+0],p=a[s+1],g=a[s+2],m=a[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=m;return}if(u!==m||c!==f||l!==p||h!==g){let x=1-o,d=c*f+l*p+h*g+u*m,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,d*_);x=Math.sin(x*S)/b,o=Math.sin(o*S)/b}let v=o*_;if(c=c*x+f*v,l=l*x+p*v,h=h*x+g*v,u=u*x+m*v,x===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=a[s],f=a[s+1],p=a[s+2],g=a[s+3];return e[t]=o*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-o*p,e[t+2]=l*g+h*p+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(a/2),f=c(n/2),p=c(r/2),g=c(a/2);switch(s){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+s*o+r*l-a*c,this._y=r*h+s*c+a*o-n*l,this._z=a*h+s*l+n*c-r*o,this._w=s*h-n*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*n),h=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+c*l+s*u-o*h,this.y=n+c*h+o*l-a*u,this.z=r+c*u+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-n*c,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new V,nh=new Jt,Ye=class i{constructor(e,t,n,r,a,s,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,c,l)}set(e,t,n,r,a,s,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],m=r[0],x=r[3],d=r[6],_=r[1],y=r[4],v=r[7],b=r[2],S=r[5],E=r[8];return a[0]=s*m+o*_+c*b,a[3]=s*x+o*y+c*S,a[6]=s*d+o*v+c*E,a[1]=l*m+h*_+u*b,a[4]=l*x+h*y+u*S,a[7]=l*d+h*v+u*E,a[2]=f*m+p*_+g*b,a[5]=f*x+p*y+g*S,a[8]=f*d+p*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*o*l-n*a*h+n*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*s-o*l,f=o*c-h*a,p=l*a-s*c,g=t*u+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=u*m,e[1]=(r*l-h*n)*m,e[2]=(o*n-r*s)*m,e[3]=f*m,e[4]=(h*t-r*c)*m,e[5]=(r*a-o*t)*m,e[6]=p*m,e[7]=(n*c-l*t)*m,e[8]=(s*t-n*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lc.makeScale(e,t)),this}rotate(e){return this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lc=new Ye;function hl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=Jr("canvas");return i.style.display="block",i}var ih={};function ur(i){i in ih||(ih[i]=!0,console.warn(i))}function yu(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var rh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===st&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===st&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kn?Yr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:rh,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:rh,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var tt=ld();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=Jr("canvas")),qi.width=e.width,qi.height=e.height;let r=qi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Wn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hd=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(hc(r[s].image)):a.push(hc(r[s]))}else a=hc(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ud=0,uc=new V,Wt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,r=ai,a=tn,s=ui,o=fn,c=Mn,l=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ui(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ga:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ga:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=jc;Wt.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],m=c[2],x=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(p+1)/2,b=(d+1)/2,S=(h+f)/4,E=(u+m)/4,w=(g+x)/4;return y>v&&y>b?y<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(y),r=S/n,a=E/n):v>b?v<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),n=S/r,a=w/r):b<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),n=E/a,r=w/a),this.set(n,r,a,t),this}let _=Math.sqrt((x-g)*(x-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:n.depth},a=new Wt(r);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,_n):_n.fromBufferAttribute(a,s),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Hs.subVectors(this.max,Nr),Yi.subVectors(e.a,Nr),Zi.subVectors(e.b,Nr),Ji.subVectors(e.c,Nr),ei.subVectors(Zi,Yi),ti.subVectors(Ji,Zi),vi.subVectors(Yi,Ji);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!fc(t,Yi,Zi,Ji,Hs)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,Yi,Zi,Ji,Hs))?!1:(Gs.crossVectors(ei,ti),t=[Gs.x,Gs.y,Gs.z],fc(t,Yi,Zi,Ji,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new V,new V,new V,new V,new V,new V,new V,new V],_n=new V,Vs=new In,Yi=new V,Zi=new V,Ji=new V,ei=new V,ti=new V,vi=new V,Nr=new V,Hs=new V,Gs=new V,yi=new V;function fc(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){yi.fromArray(i,a);let o=r.x*Math.abs(yi.x)+r.y*Math.abs(yi.y)+r.z*Math.abs(yi.z),c=e.dot(yi),l=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var fd=new In,Fr=new V,dc=new V,Yn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fd.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(dc)),this.expandByPoint(Fr.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zn=new V,pc=new V,Ws=new V,ni=new V,mc=new V,Xs=new V,xc=new V,Kr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pc.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(pc);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Ws),o=ni.dot(this.direction),c=-ni.dot(Ws),l=ni.lengthSq(),h=Math.abs(1-s*s),u,f,p,g;if(h>0)if(u=s*c-o,f=s*o-c,g=a*h,u>=0)if(f>=-g)if(f<=g){let m=1/h;u*=m,f*=m,p=u*(u+s*f+2*o)+f*(s*u+f+2*c)+l}else f=a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-s*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-a,-c),a),p=f*(f+2*c)+l):(u=Math.max(0,-(s*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+f*(f+2*c)+l);else f=s>0?-a:a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pc).addScaledVector(Ws,f),p}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),r=zn.dot(zn)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(a=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,r,a){mc.subVectors(t,e),Xs.subVectors(n,e),xc.crossVectors(mc,Xs);let s=this.direction.dot(xc),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ni.subVectors(this.origin,e);let c=o*this.direction.dot(Xs.crossVectors(ni,Xs));if(c<0)return null;let l=o*this.direction.dot(mc.cross(ni));if(l<0||c+l>s)return null;let h=-o*ni.dot(xc);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,r,a,s,o,c,l,h,u,f,p,g,m,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,c,l,h,u,f,p,g,m,x)}set(e,t,n,r,a,s,o,c,l,h,u,f,p,g,m,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=m,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/$i.setFromMatrixColumn(e,0).length(),a=1/$i.setFromMatrixColumn(e,1).length(),s=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let f=s*h,p=s*u,g=o*h,m=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-m*l,t[9]=-o*c,t[2]=m-f*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,m=l*u;t[0]=f+m*o,t[4]=g*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-g,t[6]=m+f*o,t[10]=s*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,m=l*u;t[0]=f-m*o,t[4]=-s*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*h,t[9]=m-f*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let f=s*h,p=s*u,g=o*h,m=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+m,t[1]=c*u,t[5]=m*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,p=s*l,g=o*c,m=o*l;t[0]=c*h,t[4]=m-f*u,t[8]=g*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-m*u}else if(e.order==="XZY"){let f=s*c,p=s*l,g=o*c,m=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+m,t[5]=s*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,pd)}lookAt(e,t,n){let r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ii.crossVectors(n,Qt),ii.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ii.crossVectors(n,Qt)),ii.normalize(),qs.crossVectors(Qt,ii),r[0]=ii.x,r[4]=qs.x,r[8]=Qt.x,r[1]=ii.y,r[5]=qs.y,r[9]=Qt.y,r[2]=ii.z,r[6]=qs.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],m=n[6],x=n[10],d=n[14],_=n[3],y=n[7],v=n[11],b=n[15],S=r[0],E=r[4],w=r[8],M=r[12],T=r[1],A=r[5],C=r[9],I=r[13],L=r[2],R=r[6],U=r[10],z=r[14],B=r[3],H=r[7],$=r[11],K=r[15];return a[0]=s*S+o*T+c*L+l*B,a[4]=s*E+o*A+c*R+l*H,a[8]=s*w+o*C+c*U+l*$,a[12]=s*M+o*I+c*z+l*K,a[1]=h*S+u*T+f*L+p*B,a[5]=h*E+u*A+f*R+p*H,a[9]=h*w+u*C+f*U+p*$,a[13]=h*M+u*I+f*z+p*K,a[2]=g*S+m*T+x*L+d*B,a[6]=g*E+m*A+x*R+d*H,a[10]=g*w+m*C+x*U+d*$,a[14]=g*M+m*I+x*z+d*K,a[3]=_*S+y*T+v*L+b*B,a[7]=_*E+y*A+v*R+b*H,a[11]=_*w+y*C+v*U+b*$,a[15]=_*M+y*I+v*z+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],m=e[7],x=e[11],d=e[15];return g*(+a*c*u-r*l*u-a*o*f+n*l*f+r*o*p-n*c*p)+m*(+t*c*p-t*l*f+a*s*f-r*s*p+r*l*h-a*c*h)+x*(+t*l*u-t*o*p-a*s*u+n*s*p+a*o*h-n*l*h)+d*(-r*o*h-t*c*u+t*o*f+r*s*u-n*s*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],m=e[13],x=e[14],d=e[15],_=u*x*l-m*f*l+m*c*p-o*x*p-u*c*d+o*f*d,y=g*f*l-h*x*l-g*c*p+s*x*p+h*c*d-s*f*d,v=h*m*l-g*u*l+g*o*p-s*m*p-h*o*d+s*u*d,b=g*u*c-h*m*c-g*o*f+s*m*f+h*o*x-s*u*x,S=t*_+n*y+r*v+a*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(m*f*a-u*x*a-m*r*p+n*x*p+u*r*d-n*f*d)*E,e[2]=(o*x*a-m*c*a+m*r*l-n*x*l-o*r*d+n*c*d)*E,e[3]=(u*c*a-o*f*a-u*r*l+n*f*l+o*r*p-n*c*p)*E,e[4]=y*E,e[5]=(h*x*a-g*f*a+g*r*p-t*x*p-h*r*d+t*f*d)*E,e[6]=(g*c*a-s*x*a-g*r*l+t*x*l+s*r*d-t*c*d)*E,e[7]=(s*f*a-h*c*a+h*r*l-t*f*l-s*r*p+t*c*p)*E,e[8]=v*E,e[9]=(g*u*a-h*m*a-g*n*p+t*m*p+h*n*d-t*u*d)*E,e[10]=(s*m*a-g*o*a+g*n*l-t*m*l-s*n*d+t*o*d)*E,e[11]=(h*o*a-s*u*a-h*n*l+t*u*l+s*n*p-t*o*p)*E,e[12]=b*E,e[13]=(h*m*r-g*u*r+g*n*f-t*m*f-h*n*x+t*u*x)*E,e[14]=(g*o*r-s*m*r-g*n*c+t*m*c+s*n*x-t*o*x)*E,e[15]=(s*u*r-h*o*r+h*n*c-t*u*c-s*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,c=e.z,l=a*s,h=a*o;return this.set(l*s+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*s,0,l*c-r*o,h*c+r*s,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,h=s+s,u=o+o,f=a*l,p=a*h,g=a*u,m=s*h,x=s*u,d=o*u,_=c*l,y=c*h,v=c*u,b=n.x,S=n.y,E=n.z;return r[0]=(1-(m+d))*b,r[1]=(p+v)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(p-v)*S,r[5]=(1-(f+d))*S,r[6]=(x+_)*S,r[7]=0,r[8]=(g+y)*E,r[9]=(x-_)*E,r[10]=(1-(f+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=$i.set(r[0],r[1],r[2]).length(),s=$i.set(r[4],r[5],r[6]).length(),o=$i.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],vn.copy(this);let l=1/a,h=1/s,u=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=bn,c=!1){let l=this.elements,h=2*a/(t-e),u=2*a/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),g,m;if(c)g=a/(s-a),m=s*a/(s-a);else if(o===bn)g=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===Zr)g=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=bn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),g,m;if(c)g=1/(s-a),m=s/(s-a);else if(o===bn)g=-2/(s-a),m=-(s+a)/(s-a);else if(o===Zr)g=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new V,vn=new nt,dd=new V(0,0,0),pd=new V(1,1,1),ii=new V,qs=new V,Qt=new V,ah=new nt,oh=new Jt,nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},md=0,ch=new V,Ki=new Jt,kn=new nt,Ys=new V,Or=new V,xd=new V,gd=new Jt,lh=new V(1,0,0),hh=new V(0,1,0),uh=new V(0,0,1),fh={type:"added"},_d={type:"removed"},ji={type:"childadded",child:null},gc={type:"childremoved",child:null},St=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new nn,n=new Jt,r=new V(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ye}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Or,Ys,this.up):kn.lookAt(Ys,Or,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(kn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_d),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),f=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};St.DEFAULT_UP=new V(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new V,Vn=new V,_c=new V,Hn=new V,Qi=new V,er=new V,dh=new V,vc=new V,yc=new V,bc=new V,Mc=new vt,Sc=new vt,wc=new vt,Gn=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yn.subVectors(e,t),r.cross(yn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){yn.subVectors(r,t),Vn.subVectors(n,t),_c.subVectors(e,t);let s=yn.dot(yn),o=yn.dot(Vn),c=yn.dot(_c),l=Vn.dot(Vn),h=Vn.dot(_c),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,g=(s*h-o*c)*f;return a.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,r,a,s,o,c){return this.getBarycoord(e,t,n,r,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Hn.x),c.addScaledVector(s,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(e,t,n,r,a,s){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Mc,a.x),s.addScaledVector(Sc,a.y),s.addScaledVector(wc,a.z),s}static isFrontFacing(e,t,n,r){return yn.subVectors(n,t),Vn.subVectors(e,t),yn.cross(Vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Qi.subVectors(r,n),er.subVectors(a,n),vc.subVectors(e,n);let c=Qi.dot(vc),l=er.dot(vc);if(c<=0&&l<=0)return t.copy(n);yc.subVectors(e,r);let h=Qi.dot(yc),u=er.dot(yc);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(n).addScaledVector(Qi,s);bc.subVectors(e,a);let p=Qi.dot(bc),g=er.dot(bc);if(g>=0&&p<=g)return t.copy(a);let m=p*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(er,o);let x=h*g-p*u;if(x<=0&&u-h>=0&&p-g>=0)return dh.subVectors(a,r),o=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(dh,o);let d=1/(x+m+f);return s=m*d,o=f*d,t.copy(n).addScaledVector(Qi,s).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=ll(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Tc(s,a,e+1/3),this.g=Tc(s,a,e),this.b=Tc(s,a,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return tt.workingToColorSpace(Ut.copy(this),e),Math.round($e(Ut.r*255,0,255))*65536+Math.round($e(Ut.g*255,0,255))*256+Math.round($e(Ut.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,r=Ut.g,a=Ut.b,s=Math.max(n,r,a),o=Math.min(n,r,a),c,l,h=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=h<=.5?u/(s+o):u/(2-s-o),s){case n:c=(r-a)/u+(r<a?6:0);break;case r:c=(a-n)/u+2;break;case a:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Pt){tt.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,r=Ut.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Zs);let n=Gr(ri.h,Zs.h,t),r=Gr(ri.s,Zs.s,t),a=Gr(ri.l,Zs.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new je;je.NAMES=bu;var vd=0,Zn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=wi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=xa,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ai=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new V,Js=new Pe,yd=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),r=Gt(r,this.array),a=Gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var Qr=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var es=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},bd=0,ln=new nt,Ec=new St,tr=new V,en=new In,Br=new In,At=new V,Ct=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hl(e)?es:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ye().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];en.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(en.min,Br.min),en.expandByPoint(At),At.addVectors(en.max,Br.max),en.expandByPoint(At)):(en.expandByPoint(Br.min),en.expandByPoint(Br.max))}en.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)At.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(At));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)At.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(e,l),At.add(tr)),r=Math.max(r,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let w=0;w<n.count;w++)o[w]=new V,c[w]=new V;let l=new V,h=new V,u=new V,f=new Pe,p=new Pe,g=new Pe,m=new V,x=new V;function d(w,M,T){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,T),f.fromBufferAttribute(a,w),p.fromBufferAttribute(a,M),g.fromBufferAttribute(a,T),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[w].add(m),o[M].add(m),o[T].add(m),c[w].add(x),c[M].add(x),c[T].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,M=_.length;w<M;++w){let T=_[w],A=T.start,C=T.count;for(let I=A,L=A+C;I<L;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new V,v=new V,b=new V,S=new V;function E(w){b.fromBufferAttribute(r,w),S.copy(b);let M=o[w];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(S,M);let A=v.dot(c[w])<0?-1:1;s.setXYZW(w,y.x,y.y,y.z,A)}for(let w=0,M=_.length;w<M;++w){let T=_[w],A=T.start,C=T.count;for(let I=A,L=A+C;I<L;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new V,a=new V,s=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),m=e.getX(f+1),x=e.getX(f+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?p=c[m]*o.data.stride+o.offset:p=c[m]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let a=e.morphAttributes;for(let l in a){let h=[],u=a[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new nt,bi=new Kr,$s=new Yn,mh=new V,Ks=new V,js=new V,Qs=new V,Ac=new V,ea=new V,xh=new V,ta=new V,Rt=class extends St{constructor(e=new Ct,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){ea.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let h=o[c],u=a[c];h!==0&&(Ac.fromBufferAttribute(u,e),s?ea.addScaledVector(Ac,h):ea.addScaledVector(Ac.sub(t),h))}t.add(ea)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(a),bi.copy(e.ray).recast(e.near),!($s.containsPoint(bi.origin)===!1&&(bi.intersectSphere($s,mh)===null||bi.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(a).invert(),bi.copy(e.ray).applyMatrix4(ph),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,m=f.length;g<m;g++){let x=f[g],d=s[x.materialIndex],_=Math.max(x.start,p.start),y=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let S=o.getX(v),E=o.getX(v+1),w=o.getX(v+2);r=na(this,d,e,n,l,h,u,S,E,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let x=g,d=m;x<d;x+=3){let _=o.getX(x),y=o.getX(x+1),v=o.getX(x+2);r=na(this,s,e,n,l,h,u,_,y,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,m=f.length;g<m;g++){let x=f[g],d=s[x.materialIndex],_=Math.max(x.start,p.start),y=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let S=v,E=v+1,w=v+2;r=na(this,d,e,n,l,h,u,S,E,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let x=g,d=m;x<d;x+=3){let _=x,y=x+1,v=x+2;r=na(this,s,e,n,l,h,u,_,y,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Md(i,e,t,n,r,a,s,o){let c;if(e.side===Xt?c=n.intersectTriangle(s,a,r,!0,o):c=n.intersectTriangle(r,a,s,e.side===Xn,o),c===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:i}}function na(i,e,t,n,r,a,s,o,c,l){i.getVertexPosition(o,Ks),i.getVertexPosition(c,js),i.getVertexPosition(l,Qs);let h=Md(i,e,t,n,Ks,js,Qs,xh);if(h){let u=new V;Gn.getBarycoord(xh,Ks,js,Qs,u),r&&(h.uv=Gn.getInterpolatedAttribute(r,o,c,l,u,new Pe)),a&&(h.uv1=Gn.getInterpolatedAttribute(a,o,c,l,u,new Pe)),s&&(h.normal=Gn.getInterpolatedAttribute(s,o,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new V,materialIndex:0};Gn.getNormal(Ks,js,Qs,f.normal),h.face=f,h.barycoord=u}return h}var hn=class i extends Ct{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,s,a,0),g("z","y","x",1,-1,n,t,-e,s,a,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,a,4),g("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function g(m,x,d,_,y,v,b,S,E,w,M){let T=v/E,A=b/w,C=v/2,I=b/2,L=S/2,R=E+1,U=w+1,z=0,B=0,H=new V;for(let $=0;$<U;$++){let K=$*A-I;for(let te=0;te<R;te++){let J=te*T-C;H[m]=J*_,H[x]=K*y,H[d]=L,l.push(H.x,H.y,H.z),H[m]=0,H[x]=0,H[d]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(te/E),u.push(1-$/w),z+=1}}for(let $=0;$<w;$++)for(let K=0;K<E;K++){let te=f+K+R*$,J=f+K+R*($+1),Z=f+(K+1)+R*($+1),re=f+(K+1)+R*$;c.push(te,J,re),c.push(J,Z,re),B+=6}o.addGroup(p,B,M),p+=B,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let r in n)e[r]=n[r]}return e}function Sd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ul(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Mu={clone:Ni,merge:Ot},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Sd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ts=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new V,gh=new Pe,_h=new Pe,Nt=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,gh,_h),t.subVectors(_h,gh)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*n/l,r*=s.width/c,n*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,Sa=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nt(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Nt(nr,ir,e,t);a.layers=this.layers,this.add(a);let s=new Nt(nr,ir,e,t);s.layers=this.layers,this.add(s);let o=new Nt(nr,ir,e,t);o.layers=this.layers,this.add(o);let c=new Nt(nr,ir,e,t);c.layers=this.layers,this.add(c);let l=new Nt(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ns=class extends Wt{constructor(e=[],t=Li,n,r,a,s,o,c,l,h){super(e,t,n,r,a,s,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ns(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new hn(5,5,5),a=new rn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Jn});a.uniforms.tEquirect.value=t;let s=new Rt(r,a),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=tn),new Sa(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},Cn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),d=this._getHandJoint(l,m);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var is=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pr=class extends Wt{constructor(e=null,t=1,n=1,r,a,s,o,c,l=Zt,h=Zt,u,f){super(null,s,o,c,l,h,r,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new nt,vh=new nt,ia=[],yh=new In,Ad=new nt,zr=new Rt,kr=new Yn,rs=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ad)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),yh.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),kr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,rr),vh.multiplyMatrices(n,rr),zr.matrixWorld=vh,zr.raycast(e,ia);for(let s=0,o=ia.length;s<o;s++){let c=ia[s];c.instanceId=a,c.object=this,t.push(c)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(r*this.count),r,this.count,so,Sn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<n.length;l++)s+=n[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cc=new V,Cd=new V,Rd=new Ye,An=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cc.subVectors(n,t).cross(Cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),r=this.coplanarPoint(Cc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new Yn,Id=new Pe(.5,.5),ra=new V,mr=class{constructor(e=new An,t=new An,n=new An,r=new An,a=new An,s=new An){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],h=a[4],u=a[5],f=a[6],p=a[7],g=a[8],m=a[9],x=a[10],d=a[11],_=a[12],y=a[13],v=a[14],b=a[15];if(r[0].setComponents(l-s,p-h,d-g,b-_).normalize(),r[1].setComponents(l+s,p+h,d+g,b+_).normalize(),r[2].setComponents(l+o,p+u,d+m,b+y).normalize(),r[3].setComponents(l-o,p-u,d-m,b-y).normalize(),n)r[4].setComponents(c,f,x,v).normalize(),r[5].setComponents(l-c,p-f,d-x,b-v).normalize();else if(r[4].setComponents(l-c,p-f,d-x,b-v).normalize(),t===bn)r[5].setComponents(l+c,p+f,d+x,b+v).normalize();else if(t===Zr)r[5].setComponents(c,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Id.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xr=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ta=new V,Ea=new V,bh=new nt,Vr=new Kr,sa=new Yn,Rc=new V,Mh=new V,Aa=class extends St{constructor(e=new Ct,t=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Ta.fromBufferAttribute(t,r-1),Ea.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ta.distanceTo(Ea);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=a,e.ray.intersectsSphere(sa)===!1)return;bh.copy(r).invert(),Vr.copy(e.ray).applyMatrix4(bh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,s.start),g=Math.min(h.count,s.start+s.count);for(let m=p,x=g-1;m<x;m+=l){let d=h.getX(m),_=h.getX(m+1),y=aa(this,e,Vr,c,d,_,m);y&&t.push(y)}if(this.isLineLoop){let m=h.getX(g-1),x=h.getX(p),d=aa(this,e,Vr,c,m,x,g-1);d&&t.push(d)}}else{let p=Math.max(0,s.start),g=Math.min(f.count,s.start+s.count);for(let m=p,x=g-1;m<x;m+=l){let d=aa(this,e,Vr,c,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=aa(this,e,Vr,c,g-1,p,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function aa(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,r),Ea.fromBufferAttribute(o,a),t.distanceSqToSegment(Ta,Ea,Rc,Mh)>n)return;Rc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:Mh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Sh=new V,wh=new V,ss=class extends Aa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Sh.fromBufferAttribute(t,r),wh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Sh.distanceTo(wh);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ci=class extends Wt{constructor(e,t,n,r,a,s,o,c,l){super(e,t,n,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},as=class extends Wt{constructor(e,t,n=fi,r,a,s,o=Zt,c=Zt,l,h=lr,u=1){if(h!==lr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,a,s,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},os=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gr=class i extends Ct{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],c=[],l=new V,h=new Pe;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class i extends Ct{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],g=0,m=[],x=n/2,d=0;_(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(p,2));function _(){let v=new V,b=new V,S=0,E=(t-e)/n;for(let w=0;w<=a;w++){let M=[],T=w/a,A=T*(t-e)+e;for(let C=0;C<=r;C++){let I=C/r,L=I*c+o,R=Math.sin(L),U=Math.cos(L);b.x=A*R,b.y=-T*n+x,b.z=A*U,u.push(b.x,b.y,b.z),v.set(R,E,U).normalize(),f.push(v.x,v.y,v.z),p.push(I,1-T),M.push(g++)}m.push(M)}for(let w=0;w<r;w++)for(let M=0;M<a;M++){let T=m[M][w],A=m[M+1][w],C=m[M+1][w+1],I=m[M][w+1];(e>0||M!==0)&&(h.push(T,A,I),S+=3),(t>0||M!==a-1)&&(h.push(A,C,I),S+=3)}l.addGroup(d,S,0),d+=S}function y(v){let b=g,S=new Pe,E=new V,w=0,M=v===!0?e:t,T=v===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,x*T,0),f.push(0,T,0),p.push(.5,.5),g++;let A=g;for(let C=0;C<=r;C++){let L=C/r*c+o,R=Math.cos(L),U=Math.sin(L);E.x=M*U,E.y=x*T,E.z=M*R,u.push(E.x,E.y,E.z),f.push(0,T,0),S.x=R*.5+.5,S.y=U*.5*T+.5,p.push(S.x,S.y),g++}for(let C=0;C<r;C++){let I=b+C,L=A+C;v===!0?h.push(L,L+1,I):h.push(L+1,L,I),w+=3}l.addGroup(d,w,v===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=new V,ca=new V,Ic=new V,la=new Gn,ls=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ar*t),s=e.getIndex(),o=e.getAttribute("position"),c=s?s.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let g=0;g<c;g+=3){s?(l[0]=s.getX(g),l[1]=s.getX(g+1),l[2]=s.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:m,b:x,c:d}=la;if(m.fromBufferAttribute(o,l[0]),x.fromBufferAttribute(o,l[1]),d.fromBufferAttribute(o,l[2]),la.getNormal(Ic),u[0]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[1]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=u[_],b=u[y],S=la[h[_]],E=la[h[y]],w=`${v}_${b}`,M=`${b}_${v}`;M in f&&f[M]?(Ic.dot(f[M].normal)<=a&&(p.push(S.x,S.y,S.z),p.push(E.x,E.y,E.z)),f[M]=null):w in f||(f[w]={index0:l[_],index1:l[y],normal:Ic.clone()})}}for(let g in f)if(f[g]){let{index0:m,index1:x}=f[g];oa.fromBufferAttribute(o,m),ca.fromBufferAttribute(o,x),p.push(oa.x,oa.y,oa.z),p.push(ca.x,ca.y,ca.z)}this.setAttribute("position",new at(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;t?s=t:s=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===s)return r/(a-1);let h=n[r],f=n[r+1]-h,p=(s-h)/f;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new Pe:new V);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],a=[],s=[],o=new V,c=new nt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new V)}a[0]=new V,s[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(c.makeRotationAxis(o,g))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos($e(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends sn{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends _r{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function fl(){let i=0,e=0,t=0,n=0;function r(a,s,o,c){i=a,e=o,t=-3*a+3*s-2*o-c,n=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,h,u){let f=(s-a)/l-(o-a)/(l+h)+(o-s)/h,p=(o-s)/h-(c-s)/(h+u)+(c-o)/u;f*=h,p*=h,r(s,o,f,p)},calc:function(a){let s=a*a,o=s*a;return i+e*a+t*s+n*o}}}var ha=new V,Pc=new fl,Lc=new fl,Dc=new fl,Ra=class extends sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%a]:(ha.subVectors(r[0],r[1]).add(r[0]),l=ha);let u=r[o%a],f=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(ha.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=ha),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),Pc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,m,x),Lc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,m,x),Dc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,m,x)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Lc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Dc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Pc.calc(c),Lc.calc(c),Dc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Th(i,e,t,n,r){let a=(n-e)*.5,s=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+a+s)*c+(-3*t+3*n-2*a-s)*o+a*i+t}function Pd(i,e){let t=1-i;return t*t*e}function Ld(i,e){return 2*(1-i)*i*e}function Dd(i,e){return i*i*e}function Wr(i,e,t,n){return Pd(i,e)+Ld(i,t)+Dd(i,n)}function Ud(i,e){let t=1-i;return t*t*t*e}function Nd(i,e){let t=1-i;return 3*t*t*i*e}function Fd(i,e){return 3*(1-i)*i*i*e}function Od(i,e){return i*i*i*e}function Xr(i,e,t,n,r){return Ud(i,e)+Nd(i,t)+Fd(i,n)+Od(i,r)}var hs=class extends sn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Xr(e,r.x,a.x,s.x,o.x),Xr(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends sn{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Xr(e,r.x,a.x,s.x,o.x),Xr(e,r.y,a.y,s.y,o.y),Xr(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},us=class extends sn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends sn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fs=class extends sn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Wr(e,r.x,a.x,s.x),Wr(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends sn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Wr(e,r.x,a.x,s.x),Wr(e,r.y,a.y,s.y),Wr(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ds=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Th(o,c.x,l.x,h.x,u.x),Th(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:Ra,CubicBezierCurve:hs,CubicBezierCurve3:Ia,EllipseCurve:_r,LineCurve:us,LineCurve3:Pa,QuadraticBezierCurve:fs,QuadraticBezierCurve3:La,SplineCurve:ds}),Da=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Eh[r.type]().fromJSON(r))}return this}},Ri=class extends Da{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new us(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new fs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new hs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ds(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,a,s,o,c),this}absellipse(e,t,n,r,a,s,o,c){let l=new _r(e,t,n,r,a,s,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vr=class extends Ri{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ri().fromJSON(r))}return this}};function Bd(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Su(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(n&&(a=Gd(i,e,a,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let p=i[f],g=i[f+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ps(a,s,t,o,c,l,0),s}function Su(i,e,t,n,r){let a;if(r===ep(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Ah(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Ah(s/n|0,i[s],i[s+1],a);return a&&yr(a,a.next)&&(xs(a),a=a.next),a}function Ii(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||_t(t.prev,t,t.next)===0)){if(xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ps(i,e,t,n,r,a,s){if(!i)return;!s&&a&&Zd(i,n,r,a);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(a?kd(i,n,r,a):zd(i)){e.push(c.i,i.i,l.i),xs(i),i=l.next,o=l.next;continue}if(i=l,i===o){s?s===1?(i=Vd(Ii(i),e),ps(i,e,t,n,r,a,2)):s===2&&Hd(i,e,t,n,r,a):ps(Ii(i),e,t,n,r,a,1);break}}}function zd(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(r,a,s),u=Math.min(o,c,l),f=Math.max(r,a,s),p=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Hr(r,o,a,c,s,l,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kd(i,e,t,n){let r=i.prev,a=i,s=i.next;if(_t(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,h=r.y,u=a.y,f=s.y,p=Math.min(o,c,l),g=Math.min(h,u,f),m=Math.max(o,c,l),x=Math.max(h,u,f),d=kc(p,g,e,t,n),_=kc(m,x,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=d&&v&&v.z<=_;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=x&&y!==r&&y!==s&&Hr(o,h,c,u,l,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=m&&v.y>=g&&v.y<=x&&v!==r&&v!==s&&Hr(o,h,c,u,l,f,v.x,v.y)&&_t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=x&&y!==r&&y!==s&&Hr(o,h,c,u,l,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=m&&v.y>=g&&v.y<=x&&v!==r&&v!==s&&Hr(o,h,c,u,l,f,v.x,v.y)&&_t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!yr(n,r)&&Tu(n,t,t.next,r)&&ms(n,r)&&ms(r,n)&&(e.push(n.i,t.i,r.i),xs(t),xs(t.next),t=i=r),t=t.next}while(t!==i);return Ii(t)}function Hd(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Kd(s,o)){let c=Eu(s,o);s=Ii(s,s.next),c=Ii(c,c.next),ps(s,e,t,n,r,a,0),ps(c,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function Gd(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*n,c=a<s-1?e[a+1]*n:i.length,l=Su(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push($d(l))}r.sort(Wd);for(let a=0;a<r.length;a++)t=Xd(r[a],t);return t}function Wd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Xd(i,e){let t=qd(i,e);if(!t)return e;let n=Eu(t,i);return Ii(n,n.next),Ii(t,t.next)}function qd(i,e){let t=e,n=i.x,r=i.y,a=-1/0,s;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,s=t.x<t.next.x?t:t.next,u===n))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0;t=s;do{if(n>=t.x&&t.x>=c&&n!==t.x&&wu(r<l?n:a,r,c,l,r<l?a:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);ms(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Yd(s,t)))&&(s=t,h=u)}t=t.next}while(t!==o);return s}function Yd(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Zd(i,e,t,n){let r=i;do r.z===0&&(r.z=kc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Jd(r)}function Jd(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,c--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function kc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $d(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wu(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Hr(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&wu(i,e,t,n,r,a,s,o)}function Kd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jd(i,e)&&(ms(i,e)&&ms(e,i)&&Qd(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||yr(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Tu(i,e,t,n){let r=fa(_t(i,e,t)),a=fa(_t(i,e,n)),s=fa(_t(t,n,i)),o=fa(_t(t,n,e));return!!(r!==a&&s!==o||r===0&&ua(i,t,e)||a===0&&ua(i,n,e)||s===0&&ua(t,i,n)||o===0&&ua(t,e,n))}function ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fa(i){return i>0?1:i<0?-1:0}function jd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ms(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function Qd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Eu(i,e){let t=Vc(i.i,i.x,i.y),n=Vc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Ah(i,e,t,n){let r=Vc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ep(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Hc=class{static triangulate(e,t,n=2){return Bd(e,t,n)}},cr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Ch(e),Rh(n,e);let s=e.length;t.forEach(Ch);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Rh(n,t[c]);let o=Hc.triangulate(n,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};function Ch(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var un=class i extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,f=t/c,p=[],g=[],m=[],x=[];for(let d=0;d<h;d++){let _=d*f-s;for(let y=0;y<l;y++){let v=y*u-a;g.push(v,-_,0),m.push(0,0,1),x.push(y/o),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let y=_+l*d,v=_+l*(d+1),b=_+1+l*(d+1),S=_+1+l*d;p.push(y,v,S),p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gs=class i extends Ct{constructor(e=new vr([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(s,2));function l(h){let u=r.length/3,f=h.extractPoints(t),p=f.shape,g=f.holes;cr.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,d=g.length;x<d;x++){let _=g[x];cr.isClockWise(_)===!0&&(g[x]=_.reverse())}let m=cr.triangulateShape(p,g);for(let x=0,d=g.length;x<d;x++){let _=g[x];p=p.concat(_)}for(let x=0,d=p.length;x<d;x++){let _=p[x];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let x=0,d=m.length;x<d;x++){let _=m[x],y=_[0]+u,v=_[1]+u,b=_[2]+u;n.push(y,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return tp(t,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var _s=class i extends Ct{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],c=[],l=[],h=new V,u=new V,f=new V;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let m=g/r*a,x=p/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(m),u.y=(e+t*Math.cos(x))*Math.sin(m),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let m=(r+1)*p+g-1,x=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,_=(r+1)*p+g;s.push(m,x,_),s.push(x,d,_)}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var vs=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ua=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends Pi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:a=e,o=2*t-n;break;case Oc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fc:s=e,c=2*n-t;break;case Oc:s=1,c=n+r[1]-r[0];break;default:s=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),m=g*g,x=m*g,d=-f*x+2*f*m-f*g,_=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*g+1,y=(-1-p)*x+(1.5+p)*m+.5*g,v=p*x-p*m;for(let b=0;b!==o;++b)a[b]=d*s[h+b]+_*s[l+b]+y*s[c+b]+v*s[u+b];return a}},Oa=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)a[f]=s[l+f]*u+s[c+f]*h;return a}},Ba=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&np(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pa,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(r)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let m=t[u+g];if(m!==t[f+g]||m!==t[p+g]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let u=o*n,f=s*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=va;var li=class extends an{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=qr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends an{constructor(e,t,n,r){super(e,t,n,r)}};za.prototype.ValueTypeName="color";var ka=class extends an{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName="number";var Va=class extends Pi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Jt.slerpFlat(a,0,s,l-o,s,l,c);return a}},ys=class extends an{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends an{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=qr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends an{constructor(e,t,n,r){super(e,t,n,r)}};Ha.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Au=new Ga,Wa=class{constructor(e){this.manager=e!==void 0?e:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ms=class extends bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uc=new nt,Ih=new V,Ph=new V,Gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ss=class extends ts{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wc=class extends Gc{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dl="\\[\\]\\.:\\/",ip=new RegExp("["+dl+"]","g"),pl="[^"+dl+"]",rp="[^"+dl.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",pl),ap=/(WCOD+)?/.source.replace("WCOD",rp),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),lp=new RegExp("^"+sp+ap+op+cp+"$"),hp=["material","materials","bones","map"],Xc=class{constructor(e,t,n){let r=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);hp.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Xc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);function ml(i,e,t,n){let r=up(n);switch(t){case il:return i*e;case so:return i*e/r.components*r.byteLength;case ao:return i*e/r.components*r.byteLength;case sl:return i*e*2/r.components*r.byteLength;case oo:return i*e*2/r.components*r.byteLength;case rl:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case co:return i*e*4/r.components*r.byteLength;case As:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rs:case Is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case fo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case uo:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Po:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uo:case No:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function up(i){switch(i){case Mn:case Qc:return{byteLength:1,components:1};case br:case el:case Mr:return{byteLength:2,components:1};case io:case ro:return{byteLength:2,components:4};case fi:case no:case Sn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ku(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function _p(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let m=u[p];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:a,update:s}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,u0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,g0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,C0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,im=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Em=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Om=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:vp,alphahash_pars_fragment:yp,alphamap_fragment:bp,alphamap_pars_fragment:Mp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Tp,aomap_pars_fragment:Ep,batching_pars_vertex:Ap,batching_vertex:Cp,begin_vertex:Rp,beginnormal_vertex:Ip,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:kp,color_vertex:Vp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:Jp,colorspace_pars_fragment:$p,envmap_fragment:Kp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:r0,fog_pars_fragment:s0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:o0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:l0,lights_pars_begin:h0,lights_toon_fragment:f0,lights_toon_pars_fragment:d0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:x0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:y0,logdepthbuf_fragment:b0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:E0,map_particle_fragment:A0,map_particle_pars_fragment:C0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:I0,morphinstance_vertex:P0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:k0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:$0,dithering_pars_fragment:K0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:rm,skinning_pars_vertex:sm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:fm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:xm,worldpos_vertex:gm,background_vert:_m,background_frag:vm,backgroundCube_vert:ym,backgroundCube_frag:bm,cube_vert:Mm,cube_frag:Sm,depth_vert:wm,depth_frag:Tm,distanceRGBA_vert:Em,distanceRGBA_frag:Am,equirect_vert:Cm,equirect_frag:Rm,linedashed_vert:Im,linedashed_frag:Pm,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Vm,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Km},be={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Dn={basic:{uniforms:Ot([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ot([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ot([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ot([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ot([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ot([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ot([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ot([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ot([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ot([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ot([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ot([be.common,be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ot([be.lights,be.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Dn.physical={uniforms:Ot([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var zo={r:0,b:0,g:0},Fi=new nn,jm=new nt;function Qm(i,e,t,n,r,a,s){let o=new je(0),c=a===!0?0:1,l,h,u=null,f=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function m(y){let v=!1,b=g(y);b===null?d(o,c):b&&b.isColor&&(d(b,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Ts)?(h===void 0&&(h=new Rt(new hn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ni(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(Fi)),h.material.toneMapped=tt.getTransfer(b.colorSpace)!==st,(u!==b||f!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Rt(new un(2,2),new rn({name:"BackgroundMaterial",uniforms:Ni(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(b.colorSpace)!==st,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(zo,ul(i)),n.buffers.color.setClear(zo.r,zo.g,zo.b,v,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(o,c)},render:m,addToRenderList:x,dispose:_}}function ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),a=r,s=!1;function o(T,A,C,I,L){let R=!1,U=u(I,C,A);a!==U&&(a=U,l(a.object)),R=p(T,I,C,L),R&&g(T,I,C,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(R||s)&&(s=!1,v(T,A,C,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,A,C){let I=C.wireframe===!0,L=n[T.id];L===void 0&&(L={},n[T.id]=L);let R=L[A.id];R===void 0&&(R={},L[A.id]=R);let U=R[I];return U===void 0&&(U=f(c()),R[I]=U),U}function f(T){let A=[],C=[],I=[];for(let L=0;L<t;L++)A[L]=0,C[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:I,object:T,attributes:{},index:null}}function p(T,A,C,I){let L=a.attributes,R=A.attributes,U=0,z=C.getAttributes();for(let B in z)if(z[B].location>=0){let $=L[B],K=R[B];if(K===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),$===void 0||$.attribute!==K||K&&$.data!==K.data)return!0;U++}return a.attributesNum!==U||a.index!==I}function g(T,A,C,I){let L={},R=A.attributes,U=0,z=C.getAttributes();for(let B in z)if(z[B].location>=0){let $=R[B];$===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&($=T.instanceColor));let K={};K.attribute=$,$&&$.data&&(K.data=$.data),L[B]=K,U++}a.attributes=L,a.attributesNum=U,a.index=I}function m(){let T=a.newAttributes;for(let A=0,C=T.length;A<C;A++)T[A]=0}function x(T){d(T,0)}function d(T,A){let C=a.newAttributes,I=a.enabledAttributes,L=a.attributeDivisors;C[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),L[T]!==A&&(i.vertexAttribDivisor(T,A),L[T]=A)}function _(){let T=a.newAttributes,A=a.enabledAttributes;for(let C=0,I=A.length;C<I;C++)A[C]!==T[C]&&(i.disableVertexAttribArray(C),A[C]=0)}function y(T,A,C,I,L,R,U){U===!0?i.vertexAttribIPointer(T,A,C,L,R):i.vertexAttribPointer(T,A,C,I,L,R)}function v(T,A,C,I){m();let L=I.attributes,R=C.getAttributes(),U=A.defaultAttributeValues;for(let z in R){let B=R[z];if(B.location>=0){let H=L[z];if(H===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let $=H.normalized,K=H.itemSize,te=e.get(H);if(te===void 0)continue;let J=te.buffer,Z=te.type,re=te.bytesPerElement,Y=Z===i.INT||Z===i.UNSIGNED_INT||H.gpuType===no;if(H.isInterleavedBufferAttribute){let q=H.data,ce=q.stride,se=H.offset;if(q.isInstancedInterleavedBuffer){for(let he=0;he<B.locationSize;he++)d(B.location+he,q.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<B.locationSize;he++)x(B.location+he);i.bindBuffer(i.ARRAY_BUFFER,J);for(let he=0;he<B.locationSize;he++)y(B.location+he,K/B.locationSize,Z,$,ce*re,(se+K/B.locationSize*he)*re,Y)}else{if(H.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)d(B.location+q,H.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let q=0;q<B.locationSize;q++)x(B.location+q);i.bindBuffer(i.ARRAY_BUFFER,J);for(let q=0;q<B.locationSize;q++)y(B.location+q,K/B.locationSize,Z,$,K*re,K/B.locationSize*q*re,Y)}}else if(U!==void 0){let $=U[z];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(B.location,$);break;case 3:i.vertexAttrib3fv(B.location,$);break;case 4:i.vertexAttrib4fv(B.location,$);break;default:i.vertexAttrib1fv(B.location,$)}}}}_()}function b(){w();for(let T in n){let A=n[T];for(let C in A){let I=A[C];for(let L in I)h(I[L].object),delete I[L];delete A[C]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let A=n[T.id];for(let C in A){let I=A[C];for(let L in I)h(I[L].object),delete I[L];delete A[C]}delete n[T.id]}function E(T){for(let A in n){let C=n[A];if(C[T.id]===void 0)continue;let I=C[T.id];for(let L in I)h(I[L].object),delete I[L];delete C[T.id]}}function w(){M(),s=!0,a!==r&&(a=r,l(a.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function tx(i,e,t){let n;function r(l){n=l}function a(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function s(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];t.update(g,n,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function nx(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(E){return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let w=E===Mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Sn&&!w)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function ix(i){let e=this,t=null,n=0,r=!1,a=!1,s=new An,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||a&&!x)a?h(null):l();else{let _=a?0:n,y=_*4,v=d.clippingState||null;c.value=v,v=h(g,f,y,p);for(let b=0;b!==y;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let m=u!==null?u.length:0,x=null;if(m!==0){if(x=c.value,g!==!0||x===null){let d=p+m*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<d)&&(x=new Float32Array(d));for(let y=0,v=p;y!==m;++y,v+=4)s.copy(u[y]).applyMatrix4(_,o),s.normal.toArray(x,v),x[v+3]=s.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}function rx(i){let e=new WeakMap;function t(s,o){return o===Qa?s.mapping=Li:o===eo&&(s.mapping=Di),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===Qa||o===eo)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new wa(c.height);return l.fromEquirectangularTexture(i,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var Er=4,Cu=[.125,.215,.35,.446,.526,.582],zi=20,xl=new Ss,Ru=new je,gl=null,_l=0,vl=0,yl=!1,Bi=(1+Math.sqrt(5))/2,Tr=1/Bi,Iu=[new V(-Bi,Tr,0),new V(Bi,Tr,0),new V(-Tr,0,Bi),new V(Tr,0,Bi),new V(0,Bi,-Tr),new V(0,Bi,Tr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],sx=new V,Ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=sx}=a;gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,_l,vl),this._renderer.xr.enabled=yl,e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Mr,format:fn,colorSpace:Ei,depthBuffer:!1},r=Pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ax(a)),this._blurMaterial=ox(a,e,t)}return r}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,n,r,a){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Ru),u.toneMapping=$n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let m=new Ai({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),x=new Rt(new hn,m),d=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,d=!0):(m.color.copy(Ru),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[y],a.y,a.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[y],a.z)):(c.up.set(0,l[y],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[y]));let b=this._cubeSize;ko(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),d&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Li||e.mapping===Di;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Rt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let c=this._cubeSize;ko(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Iu[(r-a-1)%Iu.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rt(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*zi-1),m=a/g,x=isFinite(a)?1+Math.floor(h*m):zi;x>zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zi}`);let d=[],_=0;for(let E=0;E<zi;++E){let w=E/m,M=Math.exp(-w*w/2);d.push(M),E===0?_+=M:E<x&&(_+=2*M)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=d,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[r],b=3*v*(r>y-Er?r-y+Er:0),S=4*(this._cubeSize-v);ko(t,b,S,3*v,2*v),c.setRenderTarget(t),c.render(u,xl)}};function ax(i){let e=[],t=[],n=[],r=i,a=i-Er+1+Cu.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let c=1/o;s>i-Er?c=Cu[s-i+Er-1]:s===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,m=3,x=2,d=1,_=new Float32Array(m*g*p),y=new Float32Array(x*g*p),v=new Float32Array(d*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,w=S>2?0:-1,M=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];_.set(M,m*g*S),y.set(f,x*g*S);let T=[S,S,S,S,S,S];v.set(T,d*g*S)}let b=new Ct;b.setAttribute("position",new Ft(_,m)),b.setAttribute("uv",new Ft(y,x)),b.setAttribute("faceIndex",new Ft(v,d)),e.push(b),r>Er&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pu(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=Ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ox(i,e,t){let n=new Float32Array(zi),r=new V(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Lu(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Du(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Qa||c===eo,h=c===Li||c===Di;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ho(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new Ho(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function hx(i,e,t,n){let r={},a=new WeakMap;function s(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];let p=a.get(f);p&&(e.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,m=0;if(p!==null){let _=p.array;m=p.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],E=_[y+2];f.push(b,S,S,E,E,b)}}else if(g!==void 0){let _=g.array;m=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,E=y+2;f.push(b,S,S,E,E,b)}}else return;let x=new(hl(f)?es:Qr)(f,1);x.version=m;let d=a.get(u);d&&e.remove(d),a.set(u,x)}function h(u){let f=a.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ux(i,e,t){let n;function r(f){n=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function c(f,p){i.drawElements(n,p,a,f*s),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,a,f*s,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,f,0,g);let x=0;for(let d=0;d<g;d++)x+=p[d];t.update(x,n,1)}function u(f,p,g,m){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<f.length;d++)l(f[d]/s,p[d],m[d]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,a,f,0,m,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*m[_];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function dx(i,e,t){let n=new WeakMap,r=new vt;function a(s,o,c){let l=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*u),E=new $r(S,v,b,u);E.type=Sn,E.needsUpdate=!0;let w=y*4;for(let T=0;T<u;T++){let A=x[T],C=d[T],I=_[T],L=v*b*4*T;for(let R=0;R<A.count;R++){let U=R*w;p===!0&&(r.fromBufferAttribute(A,R),S[L+U+0]=r.x,S[L+U+1]=r.y,S[L+U+2]=r.z,S[L+U+3]=0),g===!0&&(r.fromBufferAttribute(C,R),S[L+U+4]=r.x,S[L+U+5]=r.y,S[L+U+6]=r.z,S[L+U+7]=0),m===!0&&(r.fromBufferAttribute(I,R),S[L+U+8]=r.x,S[L+U+9]=r.y,S[L+U+10]=r.z,S[L+U+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new Pe(v,b)},n.set(o,f),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function px(i,e,t,n){let r=new WeakMap;function a(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function s(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:s}}var ju=new Wt,Uu=new as(1,1),Qu=new $r,ef=new Ma,tf=new ns,Nu=[],Fu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),zu=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Nu[r];if(a===void 0&&(a=new Float32Array(r),Nu[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wo(i,e){let t=Fu[e];t===void 0&&(t=new Int32Array(e),Fu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;zu.set(n),i.uniformMatrix2fv(this.addr,!1,zu),Tt(t,n)}}function yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;Bu.set(n),i.uniformMatrix3fv(this.addr,!1,Bu),Tt(t,n)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),Tt(t,n)}}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function Ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Ix(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(Uu.compareFunction=ol,a=Uu):a=ju,t.setTexture2D(e||a,r)}function Px(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ef,r)}function Lx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||tf,r)}function Dx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Qu,r)}function Ux(i){switch(i){case 5126:return mx;case 35664:return xx;case 35665:return gx;case 35666:return _x;case 35674:return vx;case 35675:return yx;case 35676:return bx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ex;case 36294:return Ax;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Nx(i,e){i.uniform1fv(this.addr,e)}function Fx(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function Bx(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function zx(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kx(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vx(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hx(i,e){i.uniform1iv(this.addr,e)}function Gx(i,e){i.uniform2iv(this.addr,e)}function Wx(i,e){i.uniform3iv(this.addr,e)}function Xx(i,e){i.uniform4iv(this.addr,e)}function qx(i,e){i.uniform1uiv(this.addr,e)}function Yx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function Jx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);wt(n,a)||(i.uniform1iv(this.addr,a),Tt(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||ju,a[s])}function Kx(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);wt(n,a)||(i.uniform1iv(this.addr,a),Tt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||ef,a[s])}function jx(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);wt(n,a)||(i.uniform1iv(this.addr,a),Tt(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||tf,a[s])}function Qx(i,e,t){let n=this.cache,r=e.length,a=Wo(t,r);wt(n,a)||(i.uniform1iv(this.addr,a),Tt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Qu,a[s])}function eg(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return kx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}},wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function ku(i,e){i.seq.push(e),i.map[e.id]=e}function tg(i,e,t){let n=i.name,r=n.length;for(bl.lastIndex=0;;){let a=bl.exec(n),s=bl.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){ku(t,l===void 0?new Ml(o,i,e):new Sl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new wl(o),ku(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);tg(a,s,this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Vu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ng=37297,ig=0;function rg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Hu=new Ye;function sg(i){tt._getMatrix(Hu,tt.workingColorSpace,i);let e=`mat3( ${Hu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+rg(i.getShaderSource(e),o)}else return a}function ag(i,e){let t=sg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function og(i,e){let t;switch(e){case tu:t="Linear";break;case nu:t="Reinhard";break;case iu:t="Cineon";break;case ru:t="ACESFilmic";break;case au:t="AgX";break;case ou:t="Neutral";break;case su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new V;function cg(){tt.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Ps(i){return i!==""}function Wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(fg,pg)}var dg=new Map;function pg(i,e){let t=Ze[e];if(t===void 0){let n=dg.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tl(t)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(mg,xg)}function xg(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(e="SHADOWMAP_TYPE_VSM"),e}function _g(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Di:e="ENVMAP_TYPE_CUBE";break;case Ts:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function yg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case eu:e="ENVMAP_BLENDING_ADD";break}return e}function bg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Mg(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=gg(t),l=_g(t),h=vg(t),u=yg(t),f=bg(t),p=lg(t),g=hg(a),m=r.createProgram(),x,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ps).join(`
`),d.length>0&&(d+=`
`)):(x=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),d=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ze.tonemapping_pars_fragment:"",t.toneMapping!==$n?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),s=Tl(s),s=Wu(s,t),s=Xu(s,t),o=Tl(o),o=Wu(o,t),o=Xu(o,t),s=qu(s),o=qu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+x+s,v=_+d+o,b=Vu(r,r.VERTEX_SHADER,y),S=Vu(r,r.FRAGMENT_SHADER,v);r.attachShader(m,b),r.attachShader(m,S),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(A){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(S)||"",R=C.trim(),U=I.trim(),z=L.trim(),B=!0,H=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,b,S);else{let $=Gu(r,b,"vertex"),K=Gu(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+$+`
`+K)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(U===""||z==="")&&(H=!1);H&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:U,prefix:x},fragmentShader:{log:z,prefix:d}})}r.deleteShader(b),r.deleteShader(S),w=new Ar(r,m),M=ug(r,m)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(m,ng)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var Sg=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Al(e),t.set(e,n)),n}},Al=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function wg(i,e,t,n,r,a,s){let o=new jr,c=new El,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,T,A,C,I){let L=C.fog,R=I.geometry,U=M.isMeshStandardMaterial?C.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),B=z&&z.mapping===Ts?z.image.height:null,H=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=$!==void 0?$.length:0,te=0;R.morphAttributes.position!==void 0&&(te=1),R.morphAttributes.normal!==void 0&&(te=2),R.morphAttributes.color!==void 0&&(te=3);let J,Z,re,Y;if(H){let et=Dn[H];J=et.vertexShader,Z=et.fragmentShader}else J=M.vertexShader,Z=M.fragmentShader,c.update(M),re=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let q=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),se=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,ge=!!M.map,Xe=!!M.matcap,O=!!z,Fe=!!M.aoMap,Ue=!!M.lightMap,Ee=!!M.bumpMap,ve=!!M.normalMap,Ge=!!M.displacementMap,ye=!!M.emissiveMap,Oe=!!M.metalnessMap,rt=!!M.roughnessMap,Qe=M.anisotropy>0,N=M.clearcoat>0,P=M.dispersion>0,W=M.iridescence>0,ie=M.sheen>0,oe=M.transmission>0,ne=Qe&&!!M.anisotropyMap,Ae=N&&!!M.clearcoatMap,de=N&&!!M.clearcoatNormalMap,Ie=N&&!!M.clearcoatRoughnessMap,we=W&&!!M.iridescenceMap,fe=W&&!!M.iridescenceThicknessMap,_e=ie&&!!M.sheenColorMap,Le=ie&&!!M.sheenRoughnessMap,Te=!!M.specularMap,xe=!!M.specularColorMap,Ne=!!M.specularIntensityMap,k=oe&&!!M.transmissionMap,ue=oe&&!!M.thicknessMap,me=!!M.gradientMap,Me=!!M.alphaMap,le=M.alphaTest>0,ae=!!M.alphaHash,Ce=!!M.extensions,He=$n;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(He=i.toneMapping);let ct={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:Z,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:se,instancingColor:se&&I.instanceColor!==null,instancingMorph:se&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ei,alphaToCoverage:!!M.alphaToCoverage,map:ge,matcap:Xe,envMap:O,envMapMode:O&&z.mapping,envMapCubeUVHeight:B,aoMap:Fe,lightMap:Ue,bumpMap:Ee,normalMap:ve,displacementMap:f&&Ge,emissiveMap:ye,normalMapObjectSpace:ve&&M.normalMapType===uu,normalMapTangentSpace:ve&&M.normalMapType===al,metalnessMap:Oe,roughnessMap:rt,anisotropy:Qe,anisotropyMap:ne,clearcoat:N,clearcoatMap:Ae,clearcoatNormalMap:de,clearcoatRoughnessMap:Ie,dispersion:P,iridescence:W,iridescenceMap:we,iridescenceThicknessMap:fe,sheen:ie,sheenColorMap:_e,sheenRoughnessMap:Le,specularMap:Te,specularColorMap:xe,specularIntensityMap:Ne,transmission:oe,transmissionMap:k,thicknessMap:ue,gradientMap:me,opaque:M.transparent===!1&&M.blending===wi&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:le,alphaHash:ae,combine:M.combine,mapUv:ge&&m(M.map.channel),aoMapUv:Fe&&m(M.aoMap.channel),lightMapUv:Ue&&m(M.lightMap.channel),bumpMapUv:Ee&&m(M.bumpMap.channel),normalMapUv:ve&&m(M.normalMap.channel),displacementMapUv:Ge&&m(M.displacementMap.channel),emissiveMapUv:ye&&m(M.emissiveMap.channel),metalnessMapUv:Oe&&m(M.metalnessMap.channel),roughnessMapUv:rt&&m(M.roughnessMap.channel),anisotropyMapUv:ne&&m(M.anisotropyMap.channel),clearcoatMapUv:Ae&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Le&&m(M.sheenRoughnessMap.channel),specularMapUv:Te&&m(M.specularMap.channel),specularColorMapUv:xe&&m(M.specularColorMap.channel),specularIntensityMapUv:Ne&&m(M.specularIntensityMap.channel),transmissionMapUv:k&&m(M.transmissionMap.channel),thicknessMapUv:ue&&m(M.thicknessMap.channel),alphaMapUv:Me&&m(M.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ve||Qe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(ge||Me),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:ge&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function d(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)T.push(A),T.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(T,M),y(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function _(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let T=g[M.type],A;if(T){let C=Dn[T];A=Mu.clone(C.uniforms)}else A=M.uniforms;return A}function b(M,T){let A;for(let C=0,I=h.length;C<I;C++){let L=h[C];if(L.cacheKey===T){A=L,++A.usedTimes;break}}return A===void 0&&(A=new Mg(i,T,M,a),h.push(A)),A}function S(M){if(--M.usedTimes===0){let T=h.indexOf(M);h[T]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function w(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:w}}function Tg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,c){i.get(s)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ju(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(u,f,p,g,m,x){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=m,d.group=x),e++,d}function o(u,f,p,g,m,x){let d=s(u,f,p,g,m,x);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(u,f,p,g,m,x){let d=s(u,f,p,g,m,x);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||Eg),n.length>1&&n.sort(f||Zu),r.length>1&&r.sort(f||Zu)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:o,unshift:c,finish:h,sort:l}}function Ag(){let i=new WeakMap;function e(n,r){let a=i.get(n),s;return a===void 0?(s=new Ju,i.set(n,[s])):r>=a.length?(s=new Ju,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new je};break;case"SpotLight":t={position:new V,direction:new V,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ig=0;function Pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lg(i){let e=new Cg,t=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let r=new V,a=new nt,s=new nt;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,m=0,x=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0;l.sort(Pg);for(let M=0,T=l.length;M<T;M++){let A=l[M],C=A.color,I=A.intensity,L=A.distance,R=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*I,u+=C.g*I,f+=C.b*I;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],I);E++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,B=t.get(A);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=R,n.directionalShadowMatrix[p]=A.shadow.matrix,_++}n.directional[p]=U,p++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(C).multiplyScalar(I),U.distance=L,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[m]=U;let z=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,z.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[m]=z.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[m]=B,n.spotShadowMap[m]=R,v++}m++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(C).multiplyScalar(I),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=U,x++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,B=t.get(A);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=A.shadow.matrix,y++}n.point[g]=U,g++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(I),U.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[d]=U,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==m||w.rectAreaLength!==x||w.hemiLength!==d||w.numDirectionalShadows!==_||w.numPointShadows!==y||w.numSpotShadows!==v||w.numSpotMaps!==b||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=m,n.rectArea.length=x,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,w.directionalLength=p,w.pointLength=g,w.spotLength=m,w.rectAreaLength=x,w.hemiLength=d,w.numDirectionalShadows=_,w.numPointShadows=y,w.numSpotShadows=v,w.numSpotMaps=b,w.numLightProbes=E,n.version=Ig++)}function c(l,h){let u=0,f=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let y=l[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(x),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),s.identity(),a.copy(y.matrixWorld),a.premultiply(x),s.extractRotation(a),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function $u(i){let e=new Lg(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:s}}function Dg(i){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new $u(i),e.set(r,[o])):a>=s.length?(o=new $u(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fg(i,e,t){let n=new mr,r=new Pe,a=new Pe,s=new vt,o=new Ua({depthPacking:hu}),c=new Na,l={},h=t.maxTextureSize,u={[Xn]:Xt,[Xt]:Xn,[Ln]:Ln},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Ug,fragmentShader:Ng}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Rt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let d=this.type;this.render=function(S,E,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Jn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=d!==Pn&&this.type===Pn,L=d===Pn&&this.type!==Pn;for(let R=0,U=S.length;R<U;R++){let z=S[R],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let H=B.getFrameExtents();if(r.multiply(H),a.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/H.x),r.x=a.x*H.x,B.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/H.y),r.y=a.y*H.y,B.mapSize.y=a.y)),B.map===null||I===!0||L===!0){let K=this.type!==Pn?{minFilter:Zt,magFilter:Zt}:{};B.map!==null&&B.map.dispose(),B.map=new Rn(r.x,r.y,K),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let $=B.getViewportCount();for(let K=0;K<$;K++){let te=B.getViewport(K);s.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),C.viewport(s),B.updateMatrices(z,K),n=B.getFrustum(),v(E,w,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Pn&&_(B,w),B.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(M,T,A)};function _(S,E){let w=e.update(m);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Rn(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,w,f,m,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,w,p,m,null)}function y(S,E,w,M){let T=null,A=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=T.uuid,I=E.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let R=L[I];R===void 0&&(R=T.clone(),L[I]=R,E.addEventListener("dispose",b)),T=R}if(T.visible=E.visible,T.wireframe=E.wireframe,M===Pn?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=w}return T}function v(S,E,w,M,T){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Pn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=e.update(S),L=S.material;if(Array.isArray(L)){let R=I.groups;for(let U=0,z=R.length;U<z;U++){let B=R[U],H=L[B.materialIndex];if(H&&H.visible){let $=y(S,H,M,T);S.onBeforeShadow(i,S,E,w,I,$,B),i.renderBufferDirect(w,null,I,$,S,B),S.onAfterShadow(i,S,E,w,I,$,B)}}}else if(L.visible){let R=y(S,L,M,T);S.onBeforeShadow(i,S,E,w,I,R,null),i.renderBufferDirect(w,null,I,R,S,null),S.onAfterShadow(i,S,E,w,I,R,null)}}let C=S.children;for(let I=0,L=C.length;I<L;I++)v(C[I],E,w,M,T)}function b(S){S.target.removeEventListener("dispose",b);for(let w in l){let M=l[w],T=S.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var Og={[qa]:Ya,[Za]:Ka,[Ja]:ja,[Ti]:$a,[Ya]:qa,[Ka]:Za,[ja]:Ja,[$a]:Ti};function Bg(i,e){function t(){let k=!1,ue=new vt,me=null,Me=new vt(0,0,0,0);return{setMask:function(le){me!==le&&!k&&(i.colorMask(le,le,le,le),me=le)},setLocked:function(le){k=le},setClear:function(le,ae,Ce,He,ct){ct===!0&&(le*=He,ae*=He,Ce*=He),ue.set(le,ae,Ce,He),Me.equals(ue)===!1&&(i.clearColor(le,ae,Ce,He),Me.copy(ue))},reset:function(){k=!1,me=null,Me.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,me=null,Me=null,le=null;return{setReversed:function(ae){if(ue!==ae){let Ce=e.get("EXT_clip_control");ae?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ue=ae;let He=le;le=null,this.setClear(He)}},getReversed:function(){return ue},setTest:function(ae){ae?q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ae){me!==ae&&!k&&(i.depthMask(ae),me=ae)},setFunc:function(ae){if(ue&&(ae=Og[ae]),Me!==ae){switch(ae){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ae}},setLocked:function(ae){k=ae},setClear:function(ae){le!==ae&&(ue&&(ae=1-ae),i.clearDepth(ae),le=ae)},reset:function(){k=!1,me=null,Me=null,le=null,ue=!1}}}function r(){let k=!1,ue=null,me=null,Me=null,le=null,ae=null,Ce=null,He=null,ct=null;return{setTest:function(et){k||(et?q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(et){ue!==et&&!k&&(i.stencilMask(et),ue=et)},setFunc:function(et,On,En){(me!==et||Me!==On||le!==En)&&(i.stencilFunc(et,On,En),me=et,Me=On,le=En)},setOp:function(et,On,En){(ae!==et||Ce!==On||He!==En)&&(i.stencilOp(et,On,En),ae=et,Ce=On,He=En)},setLocked:function(et){k=et},setClear:function(et){ct!==et&&(i.clearStencil(et),ct=et)},reset:function(){k=!1,ue=null,me=null,Me=null,le=null,ae=null,Ce=null,He=null,ct=null}}}let a=new t,s=new n,o=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,m=!1,x=null,d=null,_=null,y=null,v=null,b=null,S=null,E=new je(0,0,0),w=0,M=!1,T=null,A=null,C=null,I=null,L=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=z>=2);let H=null,$={},K=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),J=new vt().fromArray(K),Z=new vt().fromArray(te);function re(k,ue,me,Me){let le=new Uint8Array(4),ae=i.createTexture();i.bindTexture(k,ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<me;Ce++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ue+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ae}let Y={};Y[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),q(i.DEPTH_TEST),s.setFunc(Ti),Ee(!1),ve(qc),q(i.CULL_FACE),Fe(Jn);function q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ce(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function se(k,ue){return u[k]!==ue?(i.bindFramebuffer(k,ue),u[k]=ue,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function he(k,ue){let me=p,Me=!1;if(k){me=f.get(ue),me===void 0&&(me=[],f.set(ue,me));let le=k.textures;if(me.length!==le.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ce=le.length;ae<Ce;ae++)me[ae]=i.COLOR_ATTACHMENT0+ae;me.length=le.length,Me=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Me=!0);Me&&i.drawBuffers(me)}function ge(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Xe={[oi]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};Xe[Bh]=i.MIN,Xe[zh]=i.MAX;let O={[kh]:i.ZERO,[Vh]:i.ONE,[Hh]:i.SRC_COLOR,[ma]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(k,ue,me,Me,le,ae,Ce,He,ct,et){if(k===Jn){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),k!==Nh){if(k!==x||et!==M){if((d!==oi||v!==oi)&&(i.blendEquation(i.FUNC_ADD),d=oi,v=oi),et)switch(k){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,b=null,S=null,E.set(0,0,0),w=0,x=k,M=et}return}le=le||ue,ae=ae||me,Ce=Ce||Me,(ue!==d||le!==v)&&(i.blendEquationSeparate(Xe[ue],Xe[le]),d=ue,v=le),(me!==_||Me!==y||ae!==b||Ce!==S)&&(i.blendFuncSeparate(O[me],O[Me],O[ae],O[Ce]),_=me,y=Me,b=ae,S=Ce),(He.equals(E)===!1||ct!==w)&&(i.blendColor(He.r,He.g,He.b,ct),E.copy(He),w=ct),x=k,M=!1}function Ue(k,ue){k.side===Ln?ce(i.CULL_FACE):q(i.CULL_FACE);let me=k.side===Xt;ue&&(me=!me),Ee(me),k.blending===wi&&k.transparent===!1?Fe(Jn):Fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);let Me=k.stencilWrite;o.setTest(Me),Me&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(k){T!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),T=k)}function ve(k){k!==Lh?(q(i.CULL_FACE),k!==A&&(k===qc?i.cullFace(i.BACK):k===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),A=k}function Ge(k){k!==C&&(U&&i.lineWidth(k),C=k)}function ye(k,ue,me){k?(q(i.POLYGON_OFFSET_FILL),(I!==ue||L!==me)&&(i.polygonOffset(ue,me),I=ue,L=me)):ce(i.POLYGON_OFFSET_FILL)}function Oe(k){k?q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function rt(k){k===void 0&&(k=i.TEXTURE0+R-1),H!==k&&(i.activeTexture(k),H=k)}function Qe(k,ue,me){me===void 0&&(H===null?me=i.TEXTURE0+R-1:me=H);let Me=$[me];Me===void 0&&(Me={type:void 0,texture:void 0},$[me]=Me),(Me.type!==k||Me.texture!==ue)&&(H!==me&&(i.activeTexture(me),H=me),i.bindTexture(k,ue||Y[k]),Me.type=k,Me.texture=ue)}function N(){let k=$[H];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(k){J.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),J.copy(k))}function Le(k){Z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function Te(k,ue){let me=l.get(ue);me===void 0&&(me=new WeakMap,l.set(ue,me));let Me=me.get(k);Me===void 0&&(Me=i.getUniformBlockIndex(ue,k.name),me.set(k,Me))}function xe(k,ue){let Me=l.get(ue).get(k);c.get(ue)!==Me&&(i.uniformBlockBinding(ue,Me,k.__bindingPointIndex),c.set(ue,Me))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,$={},u={},f=new WeakMap,p=[],g=null,m=!1,x=null,d=null,_=null,y=null,v=null,b=null,S=null,E=new je(0,0,0),w=0,M=!1,T=null,A=null,C=null,I=null,L=null,J.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:q,disable:ce,bindFramebuffer:se,drawBuffers:he,useProgram:ge,setBlending:Fe,setMaterial:Ue,setFlipSided:Ee,setCullFace:ve,setLineWidth:Ge,setPolygonOffset:ye,setScissorTest:Oe,activeTexture:rt,bindTexture:Qe,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:W,texImage2D:we,texImage3D:fe,updateUBOMapping:Te,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Ie,texSubImage2D:ie,texSubImage3D:oe,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ae,scissor:_e,viewport:Le,reset:Ne}}function zg(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return p?new OffscreenCanvas(N,P):Jr("canvas")}function m(N,P,W){let ie=1,oe=Qe(N);if((oe.width>W||oe.height>W)&&(ie=W/Math.max(oe.width,oe.height)),ie<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ne=Math.floor(ie*oe.width),Ae=Math.floor(ie*oe.height);u===void 0&&(u=g(ne,Ae));let de=P?g(ne,Ae):u;return de.width=ne,de.height=Ae,de.getContext("2d").drawImage(N,0,0,ne,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+Ae+")."),de}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function x(N){return N.generateMipmaps}function d(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,P,W,ie,oe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ne=P;if(P===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8)),P===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),P===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8)),P===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),P===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),P===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),P===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),P===i.RGBA){let Ae=oe?Yr:tt.getTransfer(ie);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=Ae===st?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(N,P){let W;return N?P===null||P===fi||P===Sr?W=i.DEPTH24_STENCIL8:P===Sn?W=i.DEPTH32F_STENCIL8:P===br&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===fi||P===Sr?W=i.DEPTH_COMPONENT24:P===Sn?W=i.DEPTH_COMPONENT32F:P===br&&(W=i.DEPTH_COMPONENT16),W}function b(N,P){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Zt&&N.minFilter!==tn?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function S(N){let P=N.target;P.removeEventListener("dispose",S),w(P),P.isVideoTexture&&h.delete(P)}function E(N){let P=N.target;P.removeEventListener("dispose",E),T(P)}function w(N){let P=n.get(N);if(P.__webglInit===void 0)return;let W=N.source,ie=f.get(W);if(ie){let oe=ie[P.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(N),Object.keys(ie).length===0&&f.delete(W)}n.remove(N)}function M(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let W=N.source,ie=f.get(W);delete ie[P.__cacheKey],s.memory.textures--}function T(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(P.__webglFramebuffer[ie]))for(let oe=0;oe<P.__webglFramebuffer[ie].length;oe++)i.deleteFramebuffer(P.__webglFramebuffer[ie][oe]);else i.deleteFramebuffer(P.__webglFramebuffer[ie]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ie])}else{if(Array.isArray(P.__webglFramebuffer))for(let ie=0;ie<P.__webglFramebuffer.length;ie++)i.deleteFramebuffer(P.__webglFramebuffer[ie]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ie=0;ie<P.__webglColorRenderbuffer.length;ie++)P.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ie]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=N.textures;for(let ie=0,oe=W.length;ie<oe;ie++){let ne=n.get(W[ie]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),s.memory.textures--),n.remove(W[ie])}n.remove(N)}let A=0;function C(){A=0}function I(){let N=A;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),A+=1,N}function L(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function R(N,P){let W=n.get(N);if(N.isVideoTexture&&Oe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let ie=N.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,N,P);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+P)}function U(N,P){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Y(W,N,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+P)}function z(N,P){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Y(W,N,P);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+P)}function B(N,P){let W=n.get(N);if(N.version>0&&W.__version!==N.version){q(W,N,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+P)}let H={[ga]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},$={[Zt]:i.NEAREST,[cu]:i.NEAREST_MIPMAP_NEAREST,[Es]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},K={[fu]:i.NEVER,[_u]:i.ALWAYS,[du]:i.LESS,[ol]:i.LEQUAL,[pu]:i.EQUAL,[gu]:i.GEQUAL,[mu]:i.GREATER,[xu]:i.NOTEQUAL};function te(N,P){if(P.type===Sn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===tn||P.magFilter===to||P.magFilter===Es||P.magFilter===ui||P.minFilter===tn||P.minFilter===to||P.minFilter===Es||P.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,H[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,H[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,H[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,$[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,$[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,K[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Zt||P.minFilter!==Es&&P.minFilter!==ui||P.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function J(N,P){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",S));let ie=P.source,oe=f.get(ie);oe===void 0&&(oe={},f.set(ie,oe));let ne=L(P);if(ne!==N.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,W=!0),oe[ne].usedTimes++;let Ae=oe[N.__cacheKey];Ae!==void 0&&(oe[N.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(P)),N.__cacheKey=ne,N.__webglTexture=oe[ne].texture}return W}function Z(N,P,W){return Math.floor(Math.floor(N/W)/P)}function re(N,P,W,ie){let ne=N.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,W,ie,P.data);else{ne.sort((fe,_e)=>fe.start-_e.start);let Ae=0;for(let fe=1;fe<ne.length;fe++){let _e=ne[Ae],Le=ne[fe],Te=_e.start+_e.count,xe=Z(Le.start,P.width,4),Ne=Z(_e.start,P.width,4);Le.start<=Te+1&&xe===Ne&&Z(Le.start+Le.count-1,P.width,4)===xe?_e.count=Math.max(_e.count,Le.start+Le.count-_e.start):(++Ae,ne[Ae]=Le)}ne.length=Ae+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let fe=0,_e=ne.length;fe<_e;fe++){let Le=ne[fe],Te=Math.floor(Le.start/4),xe=Math.ceil(Le.count/4),Ne=Te%P.width,k=Math.floor(Te/P.width),ue=xe,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Ne,k,ue,me,W,ie,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Y(N,P,W){let ie=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ie=i.TEXTURE_3D);let oe=J(N,P),ne=P.source;t.bindTexture(ie,N.__webglTexture,i.TEXTURE0+W);let Ae=n.get(ne);if(ne.version!==Ae.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let de=tt.getPrimaries(tt.workingColorSpace),Ie=P.colorSpace===Kn?null:tt.getPrimaries(P.colorSpace),we=P.colorSpace===Kn||de===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let fe=m(P.image,!1,r.maxTextureSize);fe=rt(P,fe);let _e=a.convert(P.format,P.colorSpace),Le=a.convert(P.type),Te=y(P.internalFormat,_e,Le,P.colorSpace,P.isVideoTexture);te(ie,P);let xe,Ne=P.mipmaps,k=P.isVideoTexture!==!0,ue=Ae.__version===void 0||oe===!0,me=ne.dataReady,Me=b(P,fe);if(P.isDepthTexture)Te=v(P.format===wr,P.type),ue&&(k?t.texStorage2D(i.TEXTURE_2D,1,Te,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Te,fe.width,fe.height,0,_e,Le,null));else if(P.isDataTexture)if(Ne.length>0){k&&ue&&t.texStorage2D(i.TEXTURE_2D,Me,Te,Ne[0].width,Ne[0].height);for(let le=0,ae=Ne.length;le<ae;le++)xe=Ne[le],k?me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,_e,Le,xe.data):t.texImage2D(i.TEXTURE_2D,le,Te,xe.width,xe.height,0,_e,Le,xe.data);P.generateMipmaps=!1}else k?(ue&&t.texStorage2D(i.TEXTURE_2D,Me,Te,fe.width,fe.height),me&&re(P,fe,_e,Le)):t.texImage2D(i.TEXTURE_2D,0,Te,fe.width,fe.height,0,_e,Le,fe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){k&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Te,Ne[0].width,Ne[0].height,fe.depth);for(let le=0,ae=Ne.length;le<ae;le++)if(xe=Ne[le],P.format!==fn)if(_e!==null)if(k){if(me)if(P.layerUpdates.size>0){let Ce=ml(xe.width,xe.height,P.format,P.type);for(let He of P.layerUpdates){let ct=xe.data.subarray(He*Ce/xe.data.BYTES_PER_ELEMENT,(He+1)*Ce/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,He,xe.width,xe.height,1,_e,ct)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,fe.depth,_e,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Te,xe.width,xe.height,fe.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,fe.depth,_e,Le,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Te,xe.width,xe.height,fe.depth,0,_e,Le,xe.data)}else{k&&ue&&t.texStorage2D(i.TEXTURE_2D,Me,Te,Ne[0].width,Ne[0].height);for(let le=0,ae=Ne.length;le<ae;le++)xe=Ne[le],P.format!==fn?_e!==null?k?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Te,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,_e,Le,xe.data):t.texImage2D(i.TEXTURE_2D,le,Te,xe.width,xe.height,0,_e,Le,xe.data)}else if(P.isDataArrayTexture)if(k){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Te,fe.width,fe.height,fe.depth),me)if(P.layerUpdates.size>0){let le=ml(fe.width,fe.height,P.format,P.type);for(let ae of P.layerUpdates){let Ce=fe.data.subarray(ae*le/fe.data.BYTES_PER_ELEMENT,(ae+1)*le/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,_e,Le,Ce)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,_e,Le,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,fe.width,fe.height,fe.depth,0,_e,Le,fe.data);else if(P.isData3DTexture)k?(ue&&t.texStorage3D(i.TEXTURE_3D,Me,Te,fe.width,fe.height,fe.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,_e,Le,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Te,fe.width,fe.height,fe.depth,0,_e,Le,fe.data);else if(P.isFramebufferTexture){if(ue)if(k)t.texStorage2D(i.TEXTURE_2D,Me,Te,fe.width,fe.height);else{let le=fe.width,ae=fe.height;for(let Ce=0;Ce<Me;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Te,le,ae,0,_e,Le,null),le>>=1,ae>>=1}}else if(Ne.length>0){if(k&&ue){let le=Qe(Ne[0]);t.texStorage2D(i.TEXTURE_2D,Me,Te,le.width,le.height)}for(let le=0,ae=Ne.length;le<ae;le++)xe=Ne[le],k?me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e,Le,xe):t.texImage2D(i.TEXTURE_2D,le,Te,_e,Le,xe);P.generateMipmaps=!1}else if(k){if(ue){let le=Qe(fe);t.texStorage2D(i.TEXTURE_2D,Me,Te,le.width,le.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Le,fe)}else t.texImage2D(i.TEXTURE_2D,0,Te,_e,Le,fe);x(P)&&d(ie),Ae.__version=ne.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function q(N,P,W){if(P.image.length!==6)return;let ie=J(N,P),oe=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let ne=n.get(oe);if(oe.version!==ne.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let Ae=tt.getPrimaries(tt.workingColorSpace),de=P.colorSpace===Kn?null:tt.getPrimaries(P.colorSpace),Ie=P.colorSpace===Kn||Ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let we=P.isCompressedTexture||P.image[0].isCompressedTexture,fe=P.image[0]&&P.image[0].isDataTexture,_e=[];for(let ae=0;ae<6;ae++)!we&&!fe?_e[ae]=m(P.image[ae],!0,r.maxCubemapSize):_e[ae]=fe?P.image[ae].image:P.image[ae],_e[ae]=rt(P,_e[ae]);let Le=_e[0],Te=a.convert(P.format,P.colorSpace),xe=a.convert(P.type),Ne=y(P.internalFormat,Te,xe,P.colorSpace),k=P.isVideoTexture!==!0,ue=ne.__version===void 0||ie===!0,me=oe.dataReady,Me=b(P,Le);te(i.TEXTURE_CUBE_MAP,P);let le;if(we){k&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ne,Le.width,Le.height);for(let ae=0;ae<6;ae++){le=_e[ae].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let He=le[Ce];P.format!==fn?Te!==null?k?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,0,0,He.width,He.height,Te,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,Ne,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,0,0,He.width,He.height,Te,xe,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,Ne,He.width,He.height,0,Te,xe,He.data)}}}else{if(le=P.mipmaps,k&&ue){le.length>0&&Me++;let ae=Qe(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ne,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){k?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,_e[ae].width,_e[ae].height,Te,xe,_e[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ne,_e[ae].width,_e[ae].height,0,Te,xe,_e[ae].data);for(let Ce=0;Ce<le.length;Ce++){let ct=le[Ce].image[ae].image;k?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,0,0,ct.width,ct.height,Te,xe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,Ne,ct.width,ct.height,0,Te,xe,ct.data)}}else{k?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te,xe,_e[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ne,Te,xe,_e[ae]);for(let Ce=0;Ce<le.length;Ce++){let He=le[Ce];k?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,0,0,Te,xe,He.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,Ne,Te,xe,He.image[ae])}}}x(P)&&d(i.TEXTURE_CUBE_MAP),ne.__version=oe.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ce(N,P,W,ie,oe,ne){let Ae=a.convert(W.format,W.colorSpace),de=a.convert(W.type),Ie=y(W.internalFormat,Ae,de,W.colorSpace),we=n.get(P),fe=n.get(W);if(fe.__renderTarget=P,!we.__hasExternalTextures){let _e=Math.max(1,P.width>>ne),Le=Math.max(1,P.height>>ne);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,Ie,_e,Le,P.depth,0,Ae,de,null):t.texImage2D(oe,ne,Ie,_e,Le,0,Ae,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ye(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,oe,fe.__webglTexture,0,Ge(P)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,oe,fe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(N,P,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let ie=P.depthTexture,oe=ie&&ie.isDepthTexture?ie.type:null,ne=v(P.stencilBuffer,oe),Ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Ge(P);ye(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ne,P.width,P.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ne,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ne,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,N)}else{let ie=P.textures;for(let oe=0;oe<ie.length;oe++){let ne=ie[oe],Ae=a.convert(ne.format,ne.colorSpace),de=a.convert(ne.type),Ie=y(ne.internalFormat,Ae,de,ne.colorSpace),we=Ge(P);W&&ye(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Ie,P.width,P.height):ye(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Ie,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(P.depthTexture);ie.__renderTarget=P,(!ie.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),R(P.depthTexture,0);let oe=ie.__webglTexture,ne=Ge(P);if(P.depthTexture.format===lr)ye(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(P.depthTexture.format===wr)ye(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ge(N){let P=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let ie=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ie){let oe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ie.removeEventListener("dispose",oe)};ie.addEventListener("dispose",oe),P.__depthDisposeCallback=oe}P.__boundDepthTexture=ie}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ie=N.texture.mipmaps;ie&&ie.length>0?he(P.__webglFramebuffer[0],N):he(P.__webglFramebuffer,N)}else if(W){P.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ie]),P.__webglDepthbuffer[ie]===void 0)P.__webglDepthbuffer[ie]=i.createRenderbuffer(),se(P.__webglDepthbuffer[ie],N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=P.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ne)}}else{let ie=N.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),se(P.__webglDepthbuffer,N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(N,P,W){let ie=n.get(N);P!==void 0&&ce(ie.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ge(N)}function O(N){let P=N.texture,W=n.get(N),ie=n.get(P);N.addEventListener("dispose",E);let oe=N.textures,ne=N.isWebGLCubeRenderTarget===!0,Ae=oe.length>1;if(Ae||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=P.version,s.memory.textures++),ne){W.__webglFramebuffer=[];for(let de=0;de<6;de++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[de]=[];for(let Ie=0;Ie<P.mipmaps.length;Ie++)W.__webglFramebuffer[de][Ie]=i.createFramebuffer()}else W.__webglFramebuffer[de]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let de=0;de<P.mipmaps.length;de++)W.__webglFramebuffer[de]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let de=0,Ie=oe.length;de<Ie;de++){let we=n.get(oe[de]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),s.memory.textures++)}if(N.samples>0&&ye(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){let Ie=oe[de];W.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[de]);let we=a.convert(Ie.format,Ie.colorSpace),fe=a.convert(Ie.type),_e=y(Ie.internalFormat,we,fe,Ie.colorSpace,N.isXRRenderTarget===!0),Le=Ge(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,_e,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,W.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),se(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),te(i.TEXTURE_CUBE_MAP,P);for(let de=0;de<6;de++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ie=0;Ie<P.mipmaps.length;Ie++)ce(W.__webglFramebuffer[de][Ie],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie);else ce(W.__webglFramebuffer[de],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);x(P)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let de=0,Ie=oe.length;de<Ie;de++){let we=oe[de],fe=n.get(we),_e=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_e=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,fe.__webglTexture),te(_e,we),ce(W.__webglFramebuffer,N,we,i.COLOR_ATTACHMENT0+de,_e,0),x(we)&&d(_e)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),te(de,P),P.mipmaps&&P.mipmaps.length>0)for(let Ie=0;Ie<P.mipmaps.length;Ie++)ce(W.__webglFramebuffer[Ie],N,P,i.COLOR_ATTACHMENT0,de,Ie);else ce(W.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,de,0);x(P)&&d(de),t.unbindTexture()}N.depthBuffer&&ge(N)}function Fe(N){let P=N.textures;for(let W=0,ie=P.length;W<ie;W++){let oe=P[W];if(x(oe)){let ne=_(N),Ae=n.get(oe).__webglTexture;t.bindTexture(ne,Ae),d(ne),t.unbindTexture()}}}let Ue=[],Ee=[];function ve(N){if(N.samples>0){if(ye(N)===!1){let P=N.textures,W=N.width,ie=N.height,oe=i.COLOR_BUFFER_BIT,ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(N),de=P.length>1;if(de)for(let we=0;we<P.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Ie=N.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<P.length;we++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let fe=n.get(P[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,oe,i.NEAREST),c===!0&&(Ue.length=0,Ee.length=0,Ue.push(i.COLOR_ATTACHMENT0+we),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ue.push(ne),Ee.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let we=0;we<P.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let fe=n.get(P[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Ge(N){return Math.min(r.maxSamples,N.samples)}function ye(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Oe(N){let P=s.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function rt(N,P){let W=N.colorSpace,ie=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Ei&&W!==Kn&&(tt.getTransfer(W)===st?(ie!==fn||oe!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function Qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=R,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=Xe,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ye}function kg(i,e){function t(n,r=Kn){let a,s=tt.getTransfer(r);if(n===Mn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===el)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Mr)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===rl)return i.RGB;if(n===fn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===so)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===sl)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===co)return i.RGBA_INTEGER;if(n===As||n===Cs||n===Rs||n===Is)if(s===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===As)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===As)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===ho||n===uo||n===fo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===lo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===xo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===po||n===mo)return s===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===xo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===_o||n===vo||n===yo||n===bo||n===Mo||n===So||n===wo||n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Io)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===go)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return s===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Lo||n===Do)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Po)return s===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===No||n===Fo||n===Oo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Uo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===No)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:Vg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends qn{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,m=typeof XRWebGLBinding<"u",x=new Cl,d={},_=t.getContextAttributes(),y=null,v=null,b=[],S=[],E=new Pe,w=null,M=new Nt;M.viewport=new vt;let T=new Nt;T.viewport=new vt;let A=[M,T],C=new Xa,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let q=b[Y];return q===void 0&&(q=new dr,b[Y]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Y){let q=b[Y];return q===void 0&&(q=new dr,b[Y]=q),q.getGripSpace()},this.getHand=function(Y){let q=b[Y];return q===void 0&&(q=new dr,b[Y]=q),q.getHandSpace()};function R(Y){let q=S.indexOf(Y.inputSource);if(q===-1)return;let ce=b[q];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,l||s),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){let q=S[Y];q!==null&&(S[Y]=null,b[Y].disconnect(q))}I=null,L=null,x.reset();for(let Y in d)delete d[Y];e.setRenderTarget(y),p=null,f=null,u=null,r=null,v=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,se=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?wr:lr,se=_.stencil?Sr:fi);let ge={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(ge),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Rn(f.textureWidth,f.textureHeight,{format:fn,type:Mn,depthTexture:new as(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Rn(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(Y){for(let q=0;q<Y.removed.length;q++){let ce=Y.removed[q],se=S.indexOf(ce);se>=0&&(S[se]=null,b[se].disconnect(ce))}for(let q=0;q<Y.added.length;q++){let ce=Y.added[q],se=S.indexOf(ce);if(se===-1){for(let ge=0;ge<b.length;ge++)if(ge>=S.length){S.push(ce),se=ge;break}else if(S[ge]===null){S[ge]=ce,se=ge;break}if(se===-1)break}let he=b[se];he&&he.connect(ce)}}let B=new V,H=new V;function $(Y,q,ce){B.setFromMatrixPosition(q.matrixWorld),H.setFromMatrixPosition(ce.matrixWorld);let se=B.distanceTo(H),he=q.projectionMatrix.elements,ge=ce.projectionMatrix.elements,Xe=he[14]/(he[10]-1),O=he[14]/(he[10]+1),Fe=(he[9]+1)/he[5],Ue=(he[9]-1)/he[5],Ee=(he[8]-1)/he[0],ve=(ge[8]+1)/ge[0],Ge=Xe*Ee,ye=Xe*ve,Oe=se/(-Ee+ve),rt=Oe*-Ee;if(q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(rt),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),he[10]===-1)Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Qe=Xe+Oe,N=O+Oe,P=Ge-rt,W=ye+(se-rt),ie=Fe*O/N*Qe,oe=Ue*O/N*Qe;Y.projectionMatrix.makePerspective(P,W,ie,oe,Qe,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,q){q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let q=Y.near,ce=Y.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),C.near=T.near=M.near=q,C.far=T.far=M.far=ce,(I!==C.near||L!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,L=C.far),C.layers.mask=Y.layers.mask|6,M.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let se=Y.parent,he=C.cameras;K(C,se);for(let ge=0;ge<he.length;ge++)K(he[ge],se);he.length===2?$(C,M,T):C.projectionMatrix.copy(M.projectionMatrix),te(Y,C,se)};function te(Y,q,ce){ce===null?Y.matrix.copy(q.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(Y){return d[Y]};let J=null;function Z(Y,q){if(h=q.getViewerPose(l||s),g=q,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let se=!1;ce.length!==C.cameras.length&&(C.cameras.length=0,se=!0);for(let O=0;O<ce.length;O++){let Fe=ce[O],Ue=null;if(p!==null)Ue=p.getViewport(Fe);else{let ve=u.getViewSubImage(f,Fe);Ue=ve.viewport,O===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let Ee=A[O];Ee===void 0&&(Ee=new Nt,Ee.layers.enable(O),Ee.viewport=new vt,A[O]=Ee),Ee.matrix.fromArray(Fe.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Fe.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),O===0&&(C.matrix.copy(Ee.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),se===!0&&C.cameras.push(Ee)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let O=u.getDepthInformation(ce[0]);O&&O.isValid&&O.texture&&x.init(O,r.renderState)}if(he&&he.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<ce.length;O++){let Fe=ce[O].camera;if(Fe){let Ue=d[Fe];Ue||(Ue=new os,d[Fe]=Ue);let Ee=u.getCameraImage(Fe);Ue.sourceTexture=Ee}}}}for(let ce=0;ce<b.length;ce++){let se=S[ce],he=b[ce];se!==null&&he!==void 0&&he.update(se,q,l||s)}J&&J(Y,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let re=new Ku;re.setAnimationLoop(Z),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},Oi=new nn,Gg=new nt;function Wg(i,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,ul(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(x,d):d.isMeshToonMaterial?(a(x,d),u(x,d)):d.isMeshPhongMaterial?(a(x,d),h(x,d)):d.isMeshStandardMaterial?(a(x,d),f(x,d),d.isMeshPhysicalMaterial&&p(x,d,v)):d.isMeshMatcapMaterial?(a(x,d),g(x,d)):d.isMeshDepthMaterial?a(x,d):d.isMeshDistanceMaterial?(a(x,d),m(x,d)):d.isMeshNormalMaterial?a(x,d):d.isLineBasicMaterial?(s(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?c(x,d,_,y):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Xt&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Xt&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,v=_.envMapRotation;y&&(x.envMap.value=y,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),x.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Oi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function s(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,_,y){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*_,x.scale.value=y*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,_){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xt&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,d){d.matcap&&(x.matcap.value=d.matcap)}function m(x,d){let _=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Xg(i,e,t,n){let r={},a={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",x));let b=y.program;n.updateUBOMapping(_,b);let S=e.render.frame;a[_.id]!==S&&(f(_),a[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,T=w.length;M<T;M++){let A=w[M];if(p(A,S,M,b)===!0){let C=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],L=0;for(let R=0;R<I.length;R++){let U=I[R],z=m(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+L,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,v,b){let S=_.value,E=y+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let w=b[E];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return b[E]=S,!0}else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let E=0,w=y.length;E<w;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,A=M.length;T<A;T++){let C=M[T],I=Array.isArray(C.value)?C.value:[C.value];for(let L=0,R=I.length;L<R;L++){let U=I[L],z=m(U),B=v%b,H=B%z.boundary,$=B+H;v+=H,$!==0&&b-$<z.storage&&(v+=b-$),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function m(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let v=s.indexOf(y.__bindingPointIndex);s.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);s=[],r={},a={}}return{bind:c,update:l,dispose:d}}var Go=class{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),m=new Int32Array(4),x=null,d=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Pt;let S=0,E=0,w=null,M=-1,T=null,A=new vt,C=new vt,I=null,L=new je(0),R=0,U=t.width,z=t.height,B=1,H=null,$=null,K=new vt(0,0,U,z),te=new vt(0,0,U,z),J=!1,Z=new mr,re=!1,Y=!1,q=new nt,ce=new V,se=new vt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Xe(){return w===null?B:1}let O=n;function Fe(D,G){return t.getContext(D,G)}try{let D={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",le,!1),O===null){let G="webgl2";if(O=Fe(G,D),O===null)throw Fe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ue,Ee,ve,Ge,ye,Oe,rt,Qe,N,P,W,ie,oe,ne,Ae,de,Ie,we,fe,_e,Le,Te,xe,Ne;function k(){Ue=new lx(O),Ue.init(),Te=new kg(O,Ue),Ee=new nx(O,Ue,e,Te),ve=new Bg(O,Ue),Ee.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Ge=new fx(O),ye=new Tg,Oe=new zg(O,Ue,ve,ye,Ee,Te,Ge),rt=new rx(v),Qe=new cx(v),N=new _p(O),xe=new ex(O,N),P=new hx(O,N,Ge,xe),W=new px(O,P,N,Ge),fe=new dx(O,Ee,Oe),de=new ix(ye),ie=new wg(v,rt,Qe,Ue,Ee,xe,de),oe=new Wg(v,ye),ne=new Ag,Ae=new Dg(Ue),we=new Qm(v,rt,Qe,ve,W,p,c),Ie=new Fg(v,W,Ee),Ne=new Xg(O,Ge,Ee,ve),_e=new tx(O,Ue,Ge),Le=new ux(O,Ue,Ge),Ge.programs=ie.programs,v.capabilities=Ee,v.extensions=Ue,v.properties=ye,v.renderLists=ne,v.shadowMap=Ie,v.state=ve,v.info=Ge}k();let ue=new Rl(v,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Ue.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ue.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(U,z,!1))},this.getSize=function(D){return D.set(U,z)},this.setSize=function(D,G,j=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=D,z=G,t.width=Math.floor(D*B),t.height=Math.floor(G*B),j===!0&&(t.style.width=D+"px",t.style.height=G+"px"),this.setViewport(0,0,D,G)},this.getDrawingBufferSize=function(D){return D.set(U*B,z*B).floor()},this.setDrawingBufferSize=function(D,G,j){U=D,z=G,B=j,t.width=Math.floor(D*j),t.height=Math.floor(G*j),this.setViewport(0,0,D,G)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(K)},this.setViewport=function(D,G,j,ee){D.isVector4?K.set(D.x,D.y,D.z,D.w):K.set(D,G,j,ee),ve.viewport(A.copy(K).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,G,j,ee){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,G,j,ee),ve.scissor(C.copy(te).multiplyScalar(B).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(D){ve.setScissorTest(J=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){$=D},this.getClearColor=function(D){return D.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(D=!0,G=!0,j=!0){let ee=0;if(D){let X=!1;if(w!==null){let pe=w.texture.format;X=pe===co||pe===oo||pe===ao}if(X){let pe=w.texture.type,Se=pe===Mn||pe===fi||pe===br||pe===Sr||pe===io||pe===ro,De=we.getClearColor(),Re=we.getClearAlpha(),ke=De.r,Ve=De.g,Be=De.b;Se?(g[0]=ke,g[1]=Ve,g[2]=Be,g[3]=Re,O.clearBufferuiv(O.COLOR,0,g)):(m[0]=ke,m[1]=Ve,m[2]=Be,m[3]=Re,O.clearBufferiv(O.COLOR,0,m))}else ee|=O.COLOR_BUFFER_BIT}G&&(ee|=O.DEPTH_BUFFER_BIT),j&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",le,!1),we.dispose(),ne.dispose(),Ae.dispose(),ye.dispose(),rt.dispose(),Qe.dispose(),W.dispose(),xe.dispose(),Ne.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",En),ue.removeEventListener("sessionend",ql),gi.stop()};function me(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=Ge.autoReset,G=Ie.enabled,j=Ie.autoUpdate,ee=Ie.needsUpdate,X=Ie.type;k(),Ge.autoReset=D,Ie.enabled=G,Ie.autoUpdate=j,Ie.needsUpdate=ee,Ie.type=X}function le(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){let G=D.target;G.removeEventListener("dispose",ae),Ce(G)}function Ce(D){He(D),ye.remove(D)}function He(D){let G=ye.get(D).programs;G!==void 0&&(G.forEach(function(j){ie.releaseProgram(j)}),D.isShaderMaterial&&ie.releaseShaderCache(D))}this.renderBufferDirect=function(D,G,j,ee,X,pe){G===null&&(G=he);let Se=X.isMesh&&X.matrixWorld.determinant()<0,De=Nf(D,G,j,ee,X);ve.setMaterial(ee,Se);let Re=j.index,ke=1;if(ee.wireframe===!0){if(Re=P.getWireframeAttribute(j),Re===void 0)return;ke=2}let Ve=j.drawRange,Be=j.attributes.position,Ke=Ve.start*ke,lt=(Ve.start+Ve.count)*ke;pe!==null&&(Ke=Math.max(Ke,pe.start*ke),lt=Math.min(lt,(pe.start+pe.count)*ke)),Re!==null?(Ke=Math.max(Ke,0),lt=Math.min(lt,Re.count)):Be!=null&&(Ke=Math.max(Ke,0),lt=Math.min(lt,Be.count));let yt=lt-Ke;if(yt<0||yt===1/0)return;xe.setup(X,ee,De,j,Re);let dt,ft=_e;if(Re!==null&&(dt=N.get(Re),ft=Le,ft.setIndex(dt)),X.isMesh)ee.wireframe===!0?(ve.setLineWidth(ee.wireframeLinewidth*Xe()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(X.isLine){let ze=ee.linewidth;ze===void 0&&(ze=1),ve.setLineWidth(ze*Xe()),X.isLineSegments?ft.setMode(O.LINES):X.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else X.isPoints?ft.setMode(O.POINTS):X.isSprite&&ft.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,xt=X._multiDrawCounts,it=X._multiDrawCount,Kt=Re?N.get(Re).bytesPerElement:1,Xi=ye.get(ee).currentProgram.getUniforms();for(let jt=0;jt<it;jt++)Xi.setValue(O,"_gl_DrawID",jt),ft.render(ze[jt]/Kt,xt[jt])}else if(X.isInstancedMesh)ft.renderInstances(Ke,yt,X.count);else if(j.isInstancedBufferGeometry){let ze=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xt=Math.min(j.instanceCount,ze);ft.renderInstances(Ke,yt,xt)}else ft.render(Ke,yt)};function ct(D,G,j){D.transparent===!0&&D.side===Ln&&D.forceSinglePass===!1?(D.side=Xt,D.needsUpdate=!0,zs(D,G,j),D.side=Xn,D.needsUpdate=!0,zs(D,G,j),D.side=Ln):zs(D,G,j)}this.compile=function(D,G,j=null){j===null&&(j=D),d=Ae.get(j),d.init(G),y.push(d),j.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),D!==j&&D.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let ee=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pe=X.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let De=pe[Se];ct(De,j,X),ee.add(De)}else ct(pe,j,X),ee.add(pe)}),d=y.pop(),ee},this.compileAsync=function(D,G,j=null){let ee=this.compile(D,G,j);return new Promise(X=>{function pe(){if(ee.forEach(function(Se){ye.get(Se).currentProgram.isReady()&&ee.delete(Se)}),ee.size===0){X(D);return}setTimeout(pe,10)}Ue.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let et=null;function On(D){et&&et(D)}function En(){gi.stop()}function ql(){gi.start()}let gi=new Ku;gi.setAnimationLoop(On),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(D){et=D,ue.setAnimationLoop(D),D===null?gi.stop():gi.start()},ue.addEventListener("sessionstart",En),ue.addEventListener("sessionend",ql),this.render=function(D,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,G,w),d=Ae.get(D,y.length),d.init(G),y.push(d),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(q,bn,G.reversedDepth),Y=this.localClippingEnabled,re=de.init(this.clippingPlanes,Y),x=ne.get(D,_.length),x.init(),_.push(x),ue.enabled===!0&&ue.isPresenting===!0){let pe=v.xr.getDepthSensingMesh();pe!==null&&sc(pe,G,-1/0,v.sortObjects)}sc(D,G,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(H,$),ge=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ge&&we.addToRenderList(x,D),this.info.render.frame++,re===!0&&de.beginShadows();let j=d.state.shadowsArray;Ie.render(j,D,G),re===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=x.opaque,X=x.transmissive;if(d.setupLights(),G.isArrayCamera){let pe=G.cameras;if(X.length>0)for(let Se=0,De=pe.length;Se<De;Se++){let Re=pe[Se];Zl(ee,X,D,Re)}ge&&we.render(D);for(let Se=0,De=pe.length;Se<De;Se++){let Re=pe[Se];Yl(x,D,Re,Re.viewport)}}else X.length>0&&Zl(ee,X,D,G),ge&&we.render(D),Yl(x,D,G);w!==null&&E===0&&(Oe.updateMultisampleRenderTarget(w),Oe.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(v,D,G),xe.resetDefaultState(),M=-1,T=null,y.pop(),y.length>0?(d=y[y.length-1],re===!0&&de.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function sc(D,G,j,ee){if(D.visible===!1)return;if(D.layers.test(G.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(G);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Z.intersectsSprite(D)){ee&&se.setFromMatrixPosition(D.matrixWorld).applyMatrix4(q);let Se=W.update(D),De=D.material;De.visible&&x.push(D,Se,De,j,se.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Z.intersectsObject(D))){let Se=W.update(D),De=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),se.copy(D.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),se.copy(Se.boundingSphere.center)),se.applyMatrix4(D.matrixWorld).applyMatrix4(q)),Array.isArray(De)){let Re=Se.groups;for(let ke=0,Ve=Re.length;ke<Ve;ke++){let Be=Re[ke],Ke=De[Be.materialIndex];Ke&&Ke.visible&&x.push(D,Se,Ke,j,se.z,Be)}}else De.visible&&x.push(D,Se,De,j,se.z,null)}}let pe=D.children;for(let Se=0,De=pe.length;Se<De;Se++)sc(pe[Se],G,j,ee)}function Yl(D,G,j,ee){let X=D.opaque,pe=D.transmissive,Se=D.transparent;d.setupLightsView(j),re===!0&&de.setGlobalState(v.clippingPlanes,j),ee&&ve.viewport(A.copy(ee)),X.length>0&&Bs(X,G,j),pe.length>0&&Bs(pe,G,j),Se.length>0&&Bs(Se,G,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Zl(D,G,j,ee){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new Rn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Mr:Mn,minFilter:ui,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let pe=d.state.transmissionRenderTarget[ee.id],Se=ee.viewport||A;pe.setSize(Se.z*v.transmissionResolutionScale,Se.w*v.transmissionResolutionScale);let De=v.getRenderTarget(),Re=v.getActiveCubeFace(),ke=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(L),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),ge&&we.render(j);let Ve=v.toneMapping;v.toneMapping=$n;let Be=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),re===!0&&de.setGlobalState(v.clippingPlanes,ee),Bs(D,j,ee),Oe.updateMultisampleRenderTarget(pe),Oe.updateRenderTargetMipmap(pe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let lt=0,yt=G.length;lt<yt;lt++){let dt=G[lt],ft=dt.object,ze=dt.geometry,xt=dt.material,it=dt.group;if(xt.side===Ln&&ft.layers.test(ee.layers)){let Kt=xt.side;xt.side=Xt,xt.needsUpdate=!0,Jl(ft,j,ee,ze,xt,it),xt.side=Kt,xt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Oe.updateMultisampleRenderTarget(pe),Oe.updateRenderTargetMipmap(pe))}v.setRenderTarget(De,Re,ke),v.setClearColor(L,R),Be!==void 0&&(ee.viewport=Be),v.toneMapping=Ve}function Bs(D,G,j){let ee=G.isScene===!0?G.overrideMaterial:null;for(let X=0,pe=D.length;X<pe;X++){let Se=D[X],De=Se.object,Re=Se.geometry,ke=Se.group,Ve=Se.material;Ve.allowOverride===!0&&ee!==null&&(Ve=ee),De.layers.test(j.layers)&&Jl(De,G,j,Re,Ve,ke)}}function Jl(D,G,j,ee,X,pe){D.onBeforeRender(v,G,j,ee,X,pe),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(v,G,j,ee,D,pe),X.transparent===!0&&X.side===Ln&&X.forceSinglePass===!1?(X.side=Xt,X.needsUpdate=!0,v.renderBufferDirect(j,G,ee,X,D,pe),X.side=Xn,X.needsUpdate=!0,v.renderBufferDirect(j,G,ee,X,D,pe),X.side=Ln):v.renderBufferDirect(j,G,ee,X,D,pe),D.onAfterRender(v,G,j,ee,X,pe)}function zs(D,G,j){G.isScene!==!0&&(G=he);let ee=ye.get(D),X=d.state.lights,pe=d.state.shadowsArray,Se=X.state.version,De=ie.getParameters(D,X.state,pe,G,j),Re=ie.getProgramCacheKey(De),ke=ee.programs;ee.environment=D.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(D.isMeshStandardMaterial?Qe:rt).get(D.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&D.envMap===null?G.environmentRotation:D.envMapRotation,ke===void 0&&(D.addEventListener("dispose",ae),ke=new Map,ee.programs=ke);let Ve=ke.get(Re);if(Ve!==void 0){if(ee.currentProgram===Ve&&ee.lightsStateVersion===Se)return Kl(D,De),Ve}else De.uniforms=ie.getUniforms(D),D.onBeforeCompile(De,v),Ve=ie.acquireProgram(De,Re),ke.set(Re,Ve),ee.uniforms=De.uniforms;let Be=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Be.clippingPlanes=de.uniform),Kl(D,De),ee.needsLights=Of(D),ee.lightsStateVersion=Se,ee.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Ve,ee.uniformsList=null,Ve}function $l(D){if(D.uniformsList===null){let G=D.currentProgram.getUniforms();D.uniformsList=Ar.seqWithValue(G.seq,D.uniforms)}return D.uniformsList}function Kl(D,G){let j=ye.get(D);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Nf(D,G,j,ee,X){G.isScene!==!0&&(G=he),Oe.resetTextureUnits();let pe=G.fog,Se=ee.isMeshStandardMaterial?G.environment:null,De=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ei,Re=(ee.isMeshStandardMaterial?Qe:rt).get(ee.envMap||Se),ke=ee.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ve=!!j.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Be=!!j.morphAttributes.position,Ke=!!j.morphAttributes.normal,lt=!!j.morphAttributes.color,yt=$n;ee.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(yt=v.toneMapping);let dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=dt!==void 0?dt.length:0,ze=ye.get(ee),xt=d.state.lights;if(re===!0&&(Y===!0||D!==T)){let Ht=D===T&&ee.id===M;de.setState(ee,D,Ht)}let it=!1;ee.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==xt.state.version||ze.outputColorSpace!==De||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Re||ee.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==de.numPlanes||ze.numIntersection!==de.numIntersection)||ze.vertexAlphas!==ke||ze.vertexTangents!==Ve||ze.morphTargets!==Be||ze.morphNormals!==Ke||ze.morphColors!==lt||ze.toneMapping!==yt||ze.morphTargetsCount!==ft)&&(it=!0):(it=!0,ze.__version=ee.version);let Kt=ze.currentProgram;it===!0&&(Kt=zs(ee,G,X));let Xi=!1,jt=!1,Ur=!1,gt=Kt.getUniforms(),on=ze.uniforms;if(ve.useProgram(Kt.program)&&(Xi=!0,jt=!0,Ur=!0),ee.id!==M&&(M=ee.id,jt=!0),Xi||T!==D){ve.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),gt.setValue(O,"projectionMatrix",D.projectionMatrix),gt.setValue(O,"viewMatrix",D.matrixWorldInverse);let Yt=gt.map.cameraPosition;Yt!==void 0&&Yt.setValue(O,ce.setFromMatrixPosition(D.matrixWorld)),Ee.logarithmicDepthBuffer&&gt.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&gt.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,jt=!0,Ur=!0)}if(X.isSkinnedMesh){gt.setOptional(O,X,"bindMatrix"),gt.setOptional(O,X,"bindMatrixInverse");let Ht=X.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),gt.setValue(O,"boneTexture",Ht.boneTexture,Oe))}X.isBatchedMesh&&(gt.setOptional(O,X,"batchingTexture"),gt.setValue(O,"batchingTexture",X._matricesTexture,Oe),gt.setOptional(O,X,"batchingIdTexture"),gt.setValue(O,"batchingIdTexture",X._indirectTexture,Oe),gt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(O,"batchingColorTexture",X._colorsTexture,Oe));let cn=j.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&fe.update(X,j,Kt),(jt||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,gt.setValue(O,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(on.envMap.value=Re,on.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),jt&&(gt.setValue(O,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Ff(on,Ur),pe&&ee.fog===!0&&oe.refreshFogUniforms(on,pe),oe.refreshMaterialUniforms(on,ee,B,z,d.state.transmissionRenderTarget[D.id]),Ar.upload(O,$l(ze),on,Oe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ar.upload(O,$l(ze),on,Oe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&gt.setValue(O,"center",X.center),gt.setValue(O,"modelViewMatrix",X.modelViewMatrix),gt.setValue(O,"normalMatrix",X.normalMatrix),gt.setValue(O,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Ht=ee.uniformsGroups;for(let Yt=0,ac=Ht.length;Yt<ac;Yt++){let _i=Ht[Yt];Ne.update(_i,Kt),Ne.bind(_i,Kt)}}return Kt}function Ff(D,G){D.ambientLightColor.needsUpdate=G,D.lightProbe.needsUpdate=G,D.directionalLights.needsUpdate=G,D.directionalLightShadows.needsUpdate=G,D.pointLights.needsUpdate=G,D.pointLightShadows.needsUpdate=G,D.spotLights.needsUpdate=G,D.spotLightShadows.needsUpdate=G,D.rectAreaLights.needsUpdate=G,D.hemisphereLights.needsUpdate=G}function Of(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,G,j){let ee=ye.get(D);ee.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ye.get(D.texture).__webglTexture=G,ye.get(D.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:j,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,G){let j=ye.get(D);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let Bf=O.createFramebuffer();this.setRenderTarget=function(D,G=0,j=0){w=D,S=G,E=j;let ee=!0,X=null,pe=!1,Se=!1;if(D){let Re=ye.get(D);if(Re.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Re.__webglFramebuffer===void 0)Oe.setupRenderTarget(D);else if(Re.__hasExternalTextures)Oe.rebindTextures(D,ye.get(D.texture).__webglTexture,ye.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Be=D.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&ye.has(Be)&&(D.width!==Be.image.width||D.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(D)}}let ke=D.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Se=!0);let Ve=ye.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?X=Ve[G][j]:X=Ve[G],pe=!0):D.samples>0&&Oe.useMultisampledRTT(D)===!1?X=ye.get(D).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[j]:X=Ve,A.copy(D.viewport),C.copy(D.scissor),I=D.scissorTest}else A.copy(K).multiplyScalar(B).floor(),C.copy(te).multiplyScalar(B).floor(),I=J;if(j!==0&&(X=Bf),ve.bindFramebuffer(O.FRAMEBUFFER,X)&&ee&&ve.drawBuffers(D,X),ve.viewport(A),ve.scissor(C),ve.setScissorTest(I),pe){let Re=ye.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,j)}else if(Se){let Re=G;for(let ke=0;ke<D.textures.length;ke++){let Ve=ye.get(D.textures[ke]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,j,Re)}}else if(D!==null&&j!==0){let Re=ye.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Re.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(D,G,j,ee,X,pe,Se,De=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){ve.bindFramebuffer(O.FRAMEBUFFER,Re);try{let ke=D.textures[De],Ve=ke.format,Be=ke.type;if(!Ee.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=D.width-ee&&j>=0&&j<=D.height-X&&(D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+De),O.readPixels(G,j,ee,X,Te.convert(Ve),Te.convert(Be),pe))}finally{let ke=w!==null?ye.get(w).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(D,G,j,ee,X,pe,Se,De=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re)if(G>=0&&G<=D.width-ee&&j>=0&&j<=D.height-X){ve.bindFramebuffer(O.FRAMEBUFFER,Re);let ke=D.textures[De],Ve=ke.format,Be=ke.type;if(!Ee.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+De),O.readPixels(G,j,ee,X,Te.convert(Ve),Te.convert(Be),0);let lt=w!==null?ye.get(w).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,lt);let yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await yu(O,yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.deleteBuffer(Ke),O.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,G=null,j=0){let ee=Math.pow(2,-j),X=Math.floor(D.image.width*ee),pe=Math.floor(D.image.height*ee),Se=G!==null?G.x:0,De=G!==null?G.y:0;Oe.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Se,De,X,pe),ve.unbindTexture()};let zf=O.createFramebuffer(),kf=O.createFramebuffer();this.copyTextureToTexture=function(D,G,j=null,ee=null,X=0,pe=null){pe===null&&(X!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=X,X=0):pe=0);let Se,De,Re,ke,Ve,Be,Ke,lt,yt,dt=D.isCompressedTexture?D.mipmaps[pe]:D.image;if(j!==null)Se=j.max.x-j.min.x,De=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,ke=j.min.x,Ve=j.min.y,Be=j.isBox3?j.min.z:0;else{let cn=Math.pow(2,-X);Se=Math.floor(dt.width*cn),De=Math.floor(dt.height*cn),D.isDataArrayTexture?Re=dt.depth:D.isData3DTexture?Re=Math.floor(dt.depth*cn):Re=1,ke=0,Ve=0,Be=0}ee!==null?(Ke=ee.x,lt=ee.y,yt=ee.z):(Ke=0,lt=0,yt=0);let ft=Te.convert(G.format),ze=Te.convert(G.type),xt;G.isData3DTexture?(Oe.setTexture3D(G,0),xt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Oe.setTexture2DArray(G,0),xt=O.TEXTURE_2D_ARRAY):(Oe.setTexture2D(G,0),xt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let it=O.getParameter(O.UNPACK_ROW_LENGTH),Kt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Xi=O.getParameter(O.UNPACK_SKIP_PIXELS),jt=O.getParameter(O.UNPACK_SKIP_ROWS),Ur=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,dt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ke),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Be);let gt=D.isDataArrayTexture||D.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(D.isDepthTexture){let cn=ye.get(D),Ht=ye.get(G),Yt=ye.get(cn.__renderTarget),ac=ye.get(Ht.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Yt.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let _i=0;_i<Re;_i++)gt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ye.get(D).__webglTexture,X,Be+_i),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ye.get(G).__webglTexture,pe,yt+_i)),O.blitFramebuffer(ke,Ve,Se,De,Ke,lt,Se,De,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||D.isRenderTargetTexture||ye.has(D)){let cn=ye.get(D),Ht=ye.get(G);ve.bindFramebuffer(O.READ_FRAMEBUFFER,zf),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,kf);for(let Yt=0;Yt<Re;Yt++)gt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,X,Be+Yt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,X),on?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.__webglTexture,pe,yt+Yt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ht.__webglTexture,pe),X!==0?O.blitFramebuffer(ke,Ve,Se,De,Ke,lt,Se,De,O.COLOR_BUFFER_BIT,O.NEAREST):on?O.copyTexSubImage3D(xt,pe,Ke,lt,yt+Yt,ke,Ve,Se,De):O.copyTexSubImage2D(xt,pe,Ke,lt,ke,Ve,Se,De);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(xt,pe,Ke,lt,yt,Se,De,Re,ft,ze,dt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(xt,pe,Ke,lt,yt,Se,De,Re,ft,dt.data):O.texSubImage3D(xt,pe,Ke,lt,yt,Se,De,Re,ft,ze,dt):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Ke,lt,Se,De,ft,ze,dt.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Ke,lt,dt.width,dt.height,ft,dt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Ke,lt,Se,De,ft,ze,dt);O.pixelStorei(O.UNPACK_ROW_LENGTH,it),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Kt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Xi),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ur),pe===0&&G.generateMipmaps&&O.generateMipmap(xt),ve.unbindTexture()},this.initRenderTarget=function(D){ye.get(D).__webglFramebuffer===void 0&&Oe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Oe.setTextureCube(D,0):D.isData3DTexture?Oe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Oe.setTexture2DArray(D,0):Oe.setTexture2D(D,0),ve.unbindTexture()},this.resetState=function(){S=0,E=0,w=null,ve.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function Pl(i,e,t=1){let n=Math.min((i<e?1.12:.755)*i,1.67*e)*t,r=Math.atan(.262/.559)-Math.atan(.148*e/n);return{p:new V(0,.284,.94),q:new Jt().setFromAxisAngle(new V(1,0,0),-r),f:n}}var Xo=class{constructor(e,t){this.w=e,this.h=t,this.zoom=1}register(e){this.raw=e}camera(e){if(this.raw)return{...this.raw,f:e};if(e>0)throw Error("Missing plane pose");return Pl(this.w,this.h,this.zoom)}};function nf(i){let e=i.length;for(let t=0;t<e;t++){for(let r=t+1;r<e;r++)Math.abs(i[r][t])>Math.abs(i[t][t])&&([i[t],i[r]]=[i[r],i[t]]);let n=i[t][t];if(Math.abs(n)<1e-10)return null;for(let r=t;r<=e;r++)i[t][r]/=n;for(let r=0;r<e;r++)if(r!==t){let a=i[r][t];for(let s=t;s<=e;s++)i[r][s]-=a*i[t][s]}}return i.map(t=>t[e])}function Vi(i,e){return Math.max(i,e)*.79}function Ls(i,e,t,n,r){let a=Vi(e,t),s=[],o=[],c=[],l=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let v=0;v<4;v++){let[b,S]=l[v].map(M=>M*n/2),E=(i[v].x-e/2)/a,w=(t/2-i[v].y)/a;o.push(new V(b,0,S)),c.push(E,w),s.push([b,S,1,0,0,0,-E*b,-E*S,E],[0,0,0,b,S,1,-w*b,-w*S,w])}let h=nf(s);if(!h)return null;let u=new V(h[0],h[3],-h[6]),f=new V(h[1],h[4],-h[7]),p=2/(u.length()+f.length()),g=f.clone().cross(u).normalize();f.crossVectors(u,g).normalize(),u.normalize();let m=new Jt().setFromRotationMatrix(new nt().makeBasis(u,g,f)),x=new V(h[2]*p,h[5]*p,-p);function d(v,b){let S=[];for(let E of o){let w=E.clone().applyQuaternion(v).add(b);S.push(-w.x/w.z,-w.y/w.z)}return S}function _(v){return[new Jt().setFromEuler(new nn(...v.slice(3))).multiply(m),x.clone().add(new V(...v.slice(0,3)))]}for(let v=0;v<6;v++){let b=d(m,x),S=b.map((A,C)=>c[C]-A),E=Array.from({length:6},(A,C)=>{let I=Array(6).fill(0);return I[C]=1e-5,d(..._(I)).map((L,R)=>(L-b[R])*1e5)}),w=nf(E.map((A,C)=>[...E,S].map((I,L)=>A.reduce((R,U,z)=>R+U*I[z],C===L?1e-6:0))));if(!w)return null;let[M,T]=_(w);m.copy(M),x.copy(T)}let y=Math.hypot(...d(m,x).map((v,b)=>v-c[b]))*a/2;return m.invert(),x.negate().applyQuaternion(m),x.y-=r,x.y>.065&&x.length()<5&&y<Math.max(5,e*.035)?{p:x,q:m,error:y}:null}var cf=()=>new qt.default.matrix_t(3,3,qt.default.F64_t|qt.default.C1_t),rf=()=>{let i=cf();return i.data.set([1,0,0,0,1,0,0,0,1]),i},sf=(i,e)=>new qt.default.matrix_t(i,e,qt.default.U8C1_t);function af(i,e){let t=new qt.default.pyramid_t(4);return t.allocate(i,e,qt.default.U8C1_t),t}function Ll(i,e,t){let n=i.data,r=n[6]*e+n[7]*t+n[8];return{x:(n[0]*e+n[1]*t+n[2])/r,y:(n[3]*e+n[4]*t+n[5])/r}}function Dl(i,e){let t=Pl(i,e),n=Vi(i,e),r=t.q.clone().invert();return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,s])=>{let o=new V(.34*a,0,.34*s).sub(t.p).applyQuaternion(r);return{x:i/2-n*o.x/o.z,y:e/2+n*o.y/o.z}})}function lf(i,e,t){return i.every((n,r)=>{let a=i[(r+1)%4],s=a.x-n.x,o=a.y-n.y;return s*(t-n.y)-o*(e-n.x)>6*Math.hypot(s,o)})}function qg(i,e){let t=i.cols,n=i.rows,r=i.data,a=new Map;for(let s=14;s<n-14;s+=2)for(let o=14;o<t-14;o+=2){let c=s*t+o;if(Math.abs(r[c+1]-r[c-1])+Math.abs(r[c+t]-r[c-t])<18||!lf(e,o,s))continue;let l=0,h=0,u=0;for(let g=-2;g<=2;g++)for(let m=-2;m<=2;m++){let x=c+g*t+m,d=r[x+1]-r[x-1],_=r[x+t]-r[x-t];l+=d*d,h+=_*_,u+=d*_}let f=(l+h-Math.hypot(l-h,2*u))*.5,p=(o>>4)+128*(s>>4);f>2400&&f>(a.get(p)?.score||0)&&a.set(p,{x:o,y:s,score:f})}return[...a.values()].sort((s,o)=>o.score-s.score).slice(0,180)}function of(i){let e=i.map(n=>n.x),t=i.map(n=>n.y);return[Math.max(...e)-Math.min(...e),Math.max(...t)-Math.min(...t)]}function Yg(i,e,t,n,r,a,s){let o=0,c=0,l=0,h=0,u=0,f=n*s+t,p=Math.round(a)*s+Math.round(r);for(let m=-4;m<=4;m++)for(let x=-4;x<=4;x++){let d=m*s+x,_=i[f+d],y=e[p+d];o+=_,c+=y,l+=_*_,h+=y*y,u+=_*y}let g=u-o*c/81;return g>0&&g*g>.52*(l-o*o/81)*(h-c*c/81)}var qo=class{constructor(e,t,n){let{width:r,height:a}=e;if(this.w=r,this.h=a,this.side=n,this.corners=t,this.home=Ls(t,r,a,n,0),!this.home||!lf(t,t.reduce((c,l)=>c+l.x,0)/4,t.reduce((c,l)=>c+l.y,0)/4))throw Error("\u8BF7\u4ECE\u5DE6\u4E0A\u5F00\u59CB\uFF0C\u987A\u65F6\u9488\u6807\u51FA\u5E73\u6574\u7684\u6B63\u65B9\u5F62");this.src=af(r,a),this.dst=af(r,a),this.raw=sf(r,a),qt.default.imgproc.grayscale(e.data,r,a,this.src.data[0]),this.src.build(this.src.data[0]);let s=qg(this.src.data[0],t),o=s.length;if(this.extent=of(s),o<20||this.extent[0]<r*.19||this.extent[1]<a*.12)throw Error("\u684C\u9762\u7EB9\u7406\u4E0D\u8DB3\uFF0C\u8BF7\u6362\u6709\u7EC6\u8282\u7684\u684C\u57AB\u6216\u4F7F\u7528\u5B9A\u4F4D\u5361");this.features=s,this.xy=Float32Array.from(s.flatMap(c=>[c.x,c.y])),this.uv=new Float32Array(o*2),this.ok=new Uint8Array(o),this.inliers=sf(o,1),this.kernel=new qt.default.motion_model.homography2d,this.H=rf(),this.missing=0}track(e){if(e.width!==this.w||e.height!==this.h)return null;qt.default.imgproc.grayscale(e.data,this.w,this.h,this.raw);let t=this.match(this.missing&&this.missing%3===0?rf():this.H);return t?this.missing=0:this.missing++,t}match(e){let{src:t,dst:n,w:r,h:a,features:s,xy:o,uv:c,ok:l}=this;qt.default.imgproc.warp_perspective(this.raw,n.data[0],e,0),n.build(n.data[0]),qt.default.optical_flow_lk.track(t,n,o,c,s.length,15,18,l,.02,2e-4);let h=[],u=[];for(let E=0;E<s.length;E++)if(l[E]){let w=c[2*E],M=c[2*E+1],T=s[E];if(!Yg(t.data[0].data,n.data[0].data,T.x,T.y,w,M,r))continue;let A=Ll(e,w,M);if(A.x<6||A.y<6||A.x>r-6||A.y>a-6)continue;h.push(T),u.push(A)}if(h.length<8)return null;let f=cf();if(!qt.default.motion_estimator.ransac(new qt.default.ransac_params_t(4,2,.5,.995),this.kernel,h,u,h.length,f,this.inliers,160))return null;let p=[],g=[];for(let E=0;E<h.length;E++)this.inliers.data[E]&&(p.push(h[E]),g.push(u[E]));if(p.length<Math.max(7,h.length*.42,s.length*.07)||of(p).some((E,w)=>E<this.extent[w]*.2)||!this.kernel.run(p,g,f,p.length))return null;let x=this.corners.map(({x:E,y:w})=>Ll(f,E,w)),d=Ls(x,r,a,this.side,0);if(!d||d.error>Math.max(5,this.home.error+3))return null;let _=this.home.p.clone().negate().applyQuaternion(this.home.q.clone().invert()),y=Vi(r,a),v=Ll(f,r/2-y*_.x/_.z,a/2+y*_.y/_.z),b=d.p.clone().negate().applyQuaternion(d.q.clone().invert()),S=new V(b.x+(v.x-r/2)*b.z/y,b.y-(v.y-a/2)*b.z/y,0);return d.p.add(S.applyQuaternion(d.q)),this.H=f,{...d,count:p.length}}};var Af=Ql(ff(),1);var Un=(i,e,t)=>Math.max(e,Math.min(i,t));function jn(i,e){let t=(e-i.o[1])/i.d[1];return t>0&&t<8?{x:i.o[0]+t*i.d[0],z:i.o[2]+t*i.d[2]}:null}function Yo(i){i.h=i.face===0?.0225:.011,i.w=i.turn%2?i.face===0?.011:.0225:.0165,i.l=i.turn%2?.0165:i.face===0?.011:.0225}var Zo=(i,e)=>Math.abs(i.x-e.x)<i.w+e.w-1e-5&&Math.abs(i.z-e.z)<i.l+e.l-1e-5,Zg=(i,e)=>Zo(i,e)&&Math.abs(i.y-e.y)<i.h+e.h-1e-5,df=i=>{i.x=Un(i.x,i.w-.414,.414-i.w),i.z=Un(i.z,i.l-.414,.414-i.l)};function Jg(i){let e=Math.hypot(Math.max(0,Math.abs(i.x)-i.w),Math.max(0,Math.abs(i.z)-i.l));return e<.039?.028:e<.08?.006:8e-4}function $g(i,e,t){let n=0,r=8;for(let a=0;a<3;a++){let s=[i.x,i.y,i.z][a]-e.o[a],o=[i.w,i.h,i.l][a]+t,c=e.d[a];if(Math.abs(c)<1e-7){if(Math.abs(s)>o)return 1/0;continue}let l=(s-o)/c,h=(s+o)/c;if(n=Math.max(n,Math.min(l,h)),r=Math.min(r,Math.max(l,h)),n>r)return 1/0}return n}var Jo=class{constructor(){this.reset()}reset(){this.tiles=[],this.grips=new Map,this.selected=[],this.tracks=[],this.four=!1,this.note="",this.sound="",this.count=0,this.serial=0,this.idle=!0;let e=Array.from({length:144},(t,n)=>n<136?1+n%34:n-101);for(let t=143;t;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let t=0;t<4;t++)for(let n=0;n<18;n++)for(let r=0;r<2;r++){let a=(n-8.5)*.034-.067,s=.272,o={id:e.pop(),n:this.tiles.length,turn:t,face:1,x:[a,s,-a,-s][t],z:[s,-a,-s,a][t],y:.0118+r*.022,vx:0,vy:0,vz:0,owner:null};Yo(o),this.tiles.push(o)}}sit(){this.reset();for(let e=0;e<4;e++){let t=this.tiles.slice(36*e,36*e+36),n=(a,s,o,c,l)=>{a.x=[s,o,-s,-o][e],a.z=[o,-s,-o,s][e],a.y=c,a.face=l,Yo(a)};for(let a=0;a<22;a++)n(t[a],(Math.floor(a/2)-5)*.034-.064,.272,.0118+a%2*.022,1);t.slice(22,35).sort((a,s)=>a.id-s.id).forEach((a,s)=>n(a,(s-6)*.034,.37,.0233,0)),n(t[35],.029,.126,.0118,-1)}}pick(e,t=.007){if(!e||e.d[1]>=-.001)return null;for(let n of[0,t]){let r=1/0,a=null;for(let s of this.tiles){let o=$g(s,e,n);o<r&&(r=o,a=s)}if(a)return a.owner===null?a:null}return null}quartet(e){let t=e.turn%2?"z":"x",n=t==="z"?"x":"z",r=this.tiles.filter(o=>o.owner===null&&o.turn===e.turn&&o.face===e.face&&e.face!==0&&Math.abs(e[n]-o[n])<.004),a=o=>r.filter(c=>Math.abs(c[t]-o)<.003).sort((c,l)=>l.y-c.y).slice(0,2),s=a(e[t]);for(let o of[1,-1]){let c=a(e[t]+o*.034);if(s.length===2&&c.length===2&&Math.abs(s[0].y-c[0].y)<.003&&[s,c].every(l=>Math.abs(l[0].y-l[1].y-.022)<.003))return s.concat(c)}return[]}choose(e){return this.grips.size?(this.note="\u8BF7\u5148\u653E\u4E0B\u624B\u91CC\u7684\u724C",!1):(this.four=e,this.note=e?"\u56DB\u5F20 \xB7 \u53EA\u6293\u4E24\u58A9\u5B8C\u6574\u7684\u724C":"\u5355\u5F20 \xB7 \u6BCF\u6B21\u53EA\u6293\u4E00\u5F20",!0)}grab(e,t,n=this.four){if(this.grips.has(e))return!1;let r=this.pick(t);if(!r)return this.grips.size||(this.selected=[]),!1;for(let u of this.tiles)u.owner===null&&Zo(r,u)&&Math.abs(u.x-r.x)<.006&&Math.abs(u.z-r.z)<.006&&u.y>r.y&&(r=u);let a=n?this.quartet(r):[r];if(!a.length)return this.grips.size||(this.selected=[]),this.note="\u56DB\u5F20\u9700\u8981\u76F8\u90BB\u7684\u4E24\u58A9\u5B8C\u6574\u724C",!1;let s=a.reduce((u,f)=>u+f.x,0)/a.length,o=a.reduce((u,f)=>u+f.z,0)/a.length,c=r.y,l=jn(t,c);if(!l)return!1;for(let u of a)u.transition=null,u.owner=e,u.vx=u.vy=u.vz=0;let h={order:++this.serial,group:a,x:s,z:o,initial:jn(t,.0233),dx:s-l.x,dz:o-l.z,plane:c,vx:0,vz:0,tx:s,tz:o,height:.061};return this.grips.set(e,h),this.selected=a,this.count++,this.sound="grab",this.note=a.length===4?"\u5DF2\u6293\u56DB\u5F20":"\u5DF2\u6293\u4E00\u5F20",this.layout(h,!1),this.idle=!1,!0}layout(e,t){let n=e.group,r=n[0].turn;if(e.offsets=n.map((a,s)=>{let o=t?(s-(n.length-1)/2)*.034:n.length===4?s<2?-.017:.017:0;return{x:r%2?0:o,z:r%2?o:0,y:!t&&n.length===4&&s%2===0?.022:0}}),!t&&n.length===4&&n[0][r%2?"z":"x"]>n[2][r%2?"z":"x"])for(let a of e.offsets)a.x*=-1,a.z*=-1}move(e,t,n){let r=this.grips.get(e);if(!r)return;let a=jn(t,.0233),s=a&&r.initial&&Math.hypot(a.x-r.initial.x,a.z-r.initial.z)>.026;if(r.dock=!!(s&&a.z>(r.dock?.303:.323)&&a.z<.56&&Math.abs(a.x)<.43),r.dock&&(r.rackX=a.x),!Number.isFinite(n)){let h=jn(t,r.plane);h&&(r.tx=h.x+r.dx,r.tz=h.z+r.dz);return}let o=r.group[0],c=o.h+r.offsets[0].y;r.height=Un(n,.048,.21);let l=jn(t,r.height+c);if(l){if(l.z>.414-o.l&&t.d[2]<-.05){let h=(.414-o.l-t.o[2])/t.d[2];h>0&&(r.height=Un(t.o[1]+t.d[1]*h-c,.016,.21),l={x:t.o[0]+t.d[0]*h,z:.414-o.l})}r.tx=l.x-r.offsets[0].x,r.tz=l.z-r.offsets[0].z}}carry(e,t,n=!1){let r=.414,a=.414;e.group.forEach((h,u)=>{r=Math.min(r,.414-h.w-Math.abs(e.offsets[u].x)),a=Math.min(a,.414-h.l-Math.abs(e.offsets[u].z))});let s=Un(e.tx,-r,r)-e.x,o=Un(e.tz,-a,a)-e.z,c=n?1:Math.min(1-Math.exp(-t*35),t*2.8/(Math.hypot(s,o)||1));e.x=Un(e.x+c*s,-r,r),e.z=Un(e.z+c*o,-a,a),n||(e.vx=.8*e.vx+.2*c*s/t,e.vz=.8*e.vz+.2*c*o/t);let l=e.height;e.group.forEach((h,u)=>{let f=e.offsets[u];h.x=e.x+f.x,h.z=e.z+f.z;for(let p of this.tiles)p.owner!==h.owner&&Zo(h,p)&&(p.owner===null||this.grips.get(p.owner)?.order<e.order||!e.order)&&(l=Math.max(l,p.y+p.h+.001-f.y))}),e.group.forEach((h,u)=>{h.y=l+e.offsets[u].y+h.h})}rackSpace(e,t){let n=[];for(let r of[.37,.337])for(let a=-11;a<=12-e.length;a++){let s=(a+(e.length-1)/2)*.034;this.tiles.some(o=>!e.includes(o)&&Math.abs(o.z-r)<o.l+.011&&Math.abs(o.x-s)<.017*e.length+o.w-45e-5)||n.push({x:s,z:r,cost:Math.abs(s-t)+(r===.37?0:1)})}return n.sort((r,a)=>r.cost-a.cost)[0]}action(e,t){if(t===void 0&&this.grips.size>1)return this.note="\u8BF7\u5148\u653E\u4E0B\u4E00\u624B\u724C",!1;if(!["stand","flip","out"].includes(e))return!1;let n=t!==void 0?this.grips.get(t):[...this.grips.values()].at(-1),r=n?.group||this.selected;if(!r.length||!n&&r.some(c=>c.owner!==null))return this.note="\u5148\u70B9\u9009\u6216\u6293\u8D77\u9EBB\u5C06",!1;if(e==="out"&&r.length!==1)return this.note="\u51FA\u724C\u8BF7\u5355\u72EC\u9009\u4E00\u5F20",!1;let a=e==="stand"&&t===void 0,s=a&&this.rackSpace(r,n?.rackX??n?.x??r[0].x);if(a&&!s)return this.note="\u9762\u524D\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u7406\u724C",!1;let o=n||{group:r,x:0,z:0,height:.05};if(!n){for(let c of r)o.x+=c.x/r.length,o.z+=c.z/r.length,c.owner="action";o.tx=o.x,o.tz=o.z}for(let c of r)c.transition={x:c.x,y:c.y,z:c.z,face:c.face,turn:c.turn,time:0,duration:n&&e!=="out"?.145:.24},c.face=e==="stand"?0:e==="flip"&&c.face===-1?1:-1,c.turn=0,Yo(c);if(this.layout(o,!0),a&&(o.tx=s.x,o.tz=s.z,o.height=.05),e==="out"){o.tx=0,o.tz=.137,o.height=.078;for(let c=0;c<12;c++){let l=Math.ceil(c/2)*.035*(c%2?-1:1);if(!this.tiles.some(h=>!r.includes(h)&&Math.abs(h.z-o.tz)<.023+h.l&&Math.abs(h.x-l)<r.length*.017+h.w)){o.tx=l;break}}}if(this.carry(o,.016,!0),!n||e==="out"||a){n&&this.grips.delete(r[0].owner);for(let c of r)c.owner=null,c.vx=c.vy=c.vz=0}return e==="out"&&(this.selected=[]),this.note={stand:"\u5DF2\u7ACB\u724C",flip:"\u5DF2\u7FFB\u724C",out:"\u5DF2\u51FA\u724C"}[e],this.idle=!1,!0}release(e,t=!0){let n=this.grips.get(e);if(n){if(this.selected=n.group,t&&n.dock){let r=this.rackSpace(n.group,n.rackX);if(r){for(let a of n.group)a.transition={x:a.x,y:a.y,z:a.z,turn:a.turn,face:a.face,time:0,duration:.17},a.face=0,a.turn=0,Yo(a);this.layout(n,!0),n.tx=r.x,n.tz=r.z,n.height=.045,this.note="\u5DF2\u6446\u5230\u9762\u524D"}else this.note="\u9762\u524D\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u70B9\u7ACB\u724C\u91CD\u8BD5"}else{let r=n.group[0],a=.017,s=0,o=0;for(let c of this.tiles)if(c.owner===null&&c.face!==0&&r.face!==0){let l=Math.hypot(c.x-r.x,c.z-r.z);l<a&&(a=l,s=c.x-r.x,o=c.z-r.z)}n.tx=n.x+s,n.tz=n.z+o}this.carry(n,.01,!0);for(let r of n.group)r.owner=null,r.vx=r.vz=r.vy=0;this.grips.delete(e),this.idle=!1}}push(e,t,n){if(!t||!e||e.y<-.015||e.y>.1)return;let r=e.x-t.x,a=e.z-t.z,s=Math.hypot(r,a);if(!(s<.002||s>.068))for(let o of this.tiles){if(o.owner!==null||Math.abs(o.y-e.y)>o.h+n)continue;let c=o.x-e.x,l=o.z-e.z;Math.hypot(Math.max(0,Math.abs(c)-o.w),Math.max(0,Math.abs(l)-o.l))>n||c*r+l*a<0||(o.vx=Un(r*10,-.32,.32),o.vz=Un(a*10,-.32,.32),this.idle=!1)}}visual(e,t){let n=e.transition;if(!n)return e;if(n.time+=t,n.time>=n.duration)return e.transition=null,e;let r=n.time/n.duration,a=r*r*(3-2*r),s=Math.sin(Math.PI*r);return{x:n.x+(e.x-n.x)*a,y:n.y+(e.y-n.y)*a+.057*s,z:n.z+(e.z-n.z)*a,face:n.face+(e.face-n.face)*a,turn:e.turn+((n.turn-e.turn+6)%4-2)*(1-a)}}step(e){if(this.idle&&!this.grips.size)return;let t=Math.max(1,Math.ceil(Math.min(.07,e)*100)),n=Math.max(1e-4,Math.min(.07,e)/t);for(let r=0;r<t;r++){for(let o of this.grips.values())this.carry(o,n);let a=!1,s=this.tiles.slice().sort((o,c)=>o.y-c.y);for(let o of s){if(o.owner!==null)continue;let c=o.y;o.x+=o.vx*n,o.z+=o.vz*n,df(o);let l=Jg(o);for(let h of s)if(!(h===o||!Zo(o,h))){if(h.y+h.h<=c-o.h+.001)l=Math.max(l,h.y+h.h);else if(Zg(o,h)){let u=o.x-h.x,f=o.z-h.z,p=o.w+h.w-Math.abs(u),g=o.l+h.l-Math.abs(f);p<g?(o.x+=Math.sign(u||1)*p,o.vx*=-.13):(o.z+=Math.sign(f||1)*g,o.vz*=-.13),df(o),this.sound="hit"}}if(o.vy=Math.max(-2,o.vy-9.81*n),o.y+=o.vy*n,o.y<=l+o.h){o.vy<-.32&&(this.sound=l>.01?"hit":"drop"),o.y=l+o.h,o.vy=0;let h=Math.exp(-n*16);o.vx*=h,o.vz*=h,Math.hypot(o.vx,o.vz)<.007&&(o.vx=o.vz=0)}(Math.abs(c-o.y)>1e-6||o.vx||o.vz||o.vy)&&(a=!0)}this.idle=!a&&!this.grips.size}}};var Ds=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),Kg=(i,e)=>({x:(i.x+e.x)/2,y:(i.y+e.y)/2}),jg=i=>Math.atan2(Math.sin(i),Math.cos(i)),Qg=(i,e)=>({o:i.o,d:i.d.map((t,n)=>(t+e.d[n])/2)}),pf=i=>Math.atan2(i[5].y-i[17].y,i[5].x-i[17].x);function e_(i,e){let t=i.p[0],n=e.p[0];return Math.hypot(t.x+i.vx-n.x,t.y+i.vy-n.y)/Math.max(i.span,e.span)+(i.side&&e.side&&i.side!==e.side?1.25:0)}var $o=class extends Jo{expire(e){this.tracks=this.tracks.filter(t=>e-t.time<.31?!0:(this.release(t.key,!1),!1))}observe(e,t){this.expire(t);for(let o of e)o.span=(Ds(o.p[0],o.p[9])+Ds(o.p[5],o.p[17]))/2;let n=e.filter(o=>o.span>10&&o.p.length===21).slice(0,2),r=[];for(let o of this.tracks)for(let c of n)r.push({t:o,h:c,c:e_(o,c)});let a=new Set,s=new Set;for(let{t:o,h:c,c:l}of r.sort((h,u)=>h.c-u.c))l>2.2||a.has(o)||s.has(c)||(a.add(o),s.add(c),this.update(o,c,t));for(let o of n)if(!s.has(o)&&this.tracks.length<2){let c={key:++this.serial,side:o.side,p:o.p,close:0,open:0,pinched:!1,vx:0,vy:0};this.tracks.push(c),this.update(c,o,t)}}update(e,t,n){let{p:r,r:a,span:s}=t,o=e.key;e.vx=r[0].x-e.p[0].x,e.vy=r[0].y-e.p[0].y,e.sample=t,e.time=n,e.span=s,e.p=r;let c=Qg(a[4],a[8]),l=Ds(r[4],r[8])/s;e.cursor=Kg(r[4],r[8]),e.aim=c,e.close=l<.42?e.close+1:0,e.open=l>.58?e.open+1:0;let h=[r[4].depth,r[8].depth].filter(x=>x>.08&&x<3),u=h.length?Math.min(...h):0,f=u?c.o[1]+c.d[1]*u:null;if(!e.pinched&&e.close>=2){e.pinched=!0,e.startAngle=pf(r),e.startSpan=s,e.rotated=!1;let x=this.pick(c);(f===null||Math.abs(f-(x?.y||0))<.16)&&this.grab(o,c)}e.pinched&&e.open>=2&&(this.release(o),e.pinched=!1,e.blockPushUntil=n+.4);let p=this.grips.get(o);if(p&&e.open===0){let x=jg(pf(r)-e.startAngle);Math.abs(x)<.35&&(e.rotated=!1),!e.rotated&&Math.abs(x)>1.02&&(this.action(x>0?"stand":"flip",o),e.rotated=!0);let d=f===null?.064+.25*(s/e.startSpan-1):f-.012;this.move(o,c,d)}let g=(x,d)=>{let _=a[x],y=r[x].depth;if(y>.08&&y<3)return{x:_.o[0]+_.d[0]*y,y:_.o[1]+_.d[1]*y,z:_.o[2]+_.d[2]*y};let v=jn(_,d);return v&&{...v,y:d}},m=[g(4,.027),g(8,.027),g(9,.066)];if(t.estimated)for(let[x,d]of[4,8,9].entries()){let _=t.estimated[d],y=a[d],v=y.o[1]+y.d[1]*_;v>-.012&&v<.077&&(m[x]={x:y.o[0]+y.d[0]*_,y:v,z:y.o[2]+y.d[2]*_,near:!0})}if(!e.pinched&&l>.75&&e.tips&&n>(e.blockPushUntil||0)){let x=Ds(r[8],r[0])>1.5*s&&Ds(r[12],r[0])<1.32*s;x&&m.forEach((d,_)=>{(r[[4,8,9][_]].depth||d?.near&&e.tips[_]?.near||x&&_===1)&&this.push(d,e.tips[_],_===2?.031:.009)})}e.tips=m,e.target=p?p.group[0]:this.pick(c)}};var Nn=i=>Math.max(0,Math.min(1,i));function Nl(i){return i.sort((e,t)=>e-t)[Math.floor(i.length/2)]}function t_(i,e,t,n,r){let a=[],s=[],o=[],c=Math.max(1,Math.round(r*.038)),l={x:(n[0].x+n[9].x)*.5,y:(n[0].y+n[9].y)*.5};for(let h of[l,...[1,2,3,5,6,7,9,10,13,14,17,18].map(u=>n[u])])for(let u=Math.round(h.y)-c;u<=h.y+c;u+=c)for(let f=Math.round(h.x)-c;f<=h.x+c;f+=c){if(f<0||f>=e||u<0||u>=t)continue;let p=(u*e+f)*4,g=i[p],m=i[p+1],x=i[p+2],d=(g+m+x)/3;if(d<16||d>249)continue;let _=180/(d+65);a.push((g-m)*_),s.push((g-x)*_),o.push(d)}return a.length<8?null:{red:Nl(a),blue:Nl(s),lum:Nl(o)}}function mf(i,e,t,n,r,a,s,o){let c=t_(i,e,t,n,r);if(s.fill(0),!c||r<8)return!1;let{prior:l,score:h,queue:u,seen:f}=o;l.fill(0),h.fill(0),f.fill(0);let p=e,g=t,m=0,x=0;function d(w,M,T,A){let C=M.x-w.x,I=M.y-w.y,L=C*C+I*I||1,R=Math.max(T,A)*1.9,U=Math.max(0,Math.floor(Math.min(w.x,M.x)-R)),z=Math.min(e-1,Math.ceil(Math.max(w.x,M.x)+R)),B=Math.max(0,Math.floor(Math.min(w.y,M.y)-R)),H=Math.min(t-1,Math.ceil(Math.max(w.y,M.y)+R));p=Math.min(p,U),m=Math.max(m,z),g=Math.min(g,B),x=Math.max(x,H);for(let $=B;$<=H;$++)for(let K=U;K<=z;K++){let te=Nn(((K-w.x)*C+($-w.y)*I)/L),J=K-w.x-te*C,Z=$-w.y-te*I,re=T+(A-T)*te,Y=1-(J*J+Z*Z)/(re*re*3.5),q=$*e+K;Y>l[q]&&(l[q]=Y)}}let _=n[0],y={x:(_.x+n[9].x)*.5,y:(_.y+n[9].y)*.5},v=_.x-n[9].x,b=_.y-n[9].y;d(_,{x:_.x+v*3,y:_.y+b*3},r*.32,r*.58),d(_,y,r*.34,r*.48),d(n[2],n[5],r*.205,r*.235),d(n[2],y,r*.24,r*.33),d(n[1],n[17],r*.24,r*.19);for(let w=0;w<5;w++){let M=1+4*w;d(y,n[M],r*.35,r*.18);let T=r*[.15,.116,.116,.105,.097][w];for(let A=0;A<3;A++)d(n[M+A],n[M+A+1],T*(1.15-.08*A),T*(1.04-.09*A))}let S=0,E=Math.hypot(c.red,c.blue);for(let w=g;w<=x;w++)for(let M=p;M<=m;M++){let T=w*e+M,A=T*4,C=l[T];if(C<=0)continue;let I=i[A],L=i[A+1],R=i[A+2],U=(I+L+R)/3,z=180/(U+65),B=(I-L)*z,H=(I-R)*z,$=B-c.red,K=H-c.blue,te=Math.abs(B*c.blue-H*c.red)/(E+.1),J=Nn((31-te)/13)*Nn((c.lum+35-U)/38)*Nn((128-Math.abs(B))/26),Z=Math.max(J,Nn((44+E*.22-Math.sqrt($*$+K*K))/23)),re=(B*c.red+H*c.blue)/(E+.1),Y=E>11?Nn((re-Math.max(6,E*.27))/10):Nn(1-Math.abs(U-c.lum)/47),q=a?Math.max(Math.abs(I-a[A]),Math.abs(L-a[A+1]),Math.abs(R-a[A+2])):100,ce=Nn((q-7)/13),se=Z*Y*Nn((C-.035)*4)*ce;h[T]=Math.round(se*255),C>.91&&se>.62&&(u[S++]=T,f[T]=1)}if(S<4)return!1;for(let w=0;w<S;w++){let M=u[w];for(let T=0;T<4;T++){let A=M+(T===0?-e:T===1?e:T===2?-1:1);!f[A]&&h[A]>54&&Math.abs(A%e-M%e)<2&&(f[A]=1,u[S++]=A)}}for(let w=0;w<S;w++){let M=u[w],T=M*4,A=(f[M-1]||0)+(f[M+1]||0)+(f[M-e]||0)+(f[M+e]||0);s[T]=i[T],s[T+1]=i[T+1],s[T+2]=i[T+2],s[T+3]=255*Nn((h[M]-48)/100)*(.15+A*.2125)}return!0}function xf(i){return{prior:new Float32Array(i),score:new Uint8Array(i),queue:new Int32Array(i),seen:new Uint8Array(i)}}function gf(i,e){let t=document.createElement("canvas"),n=t.getContext("2d",{willReadFrequently:!0,alpha:!1}),r,a,s,o=0,c=[0,1].map(()=>{let f={photo:{value:null},depth:{value:.3},contact:{value:new Pe},extent:{value:new Pe(1,1)}},p=new rn({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:f,vertexShader:`

        varying vec2 st;
        void main(){
          st=vec2(uv.x,1.-uv.y);
          gl_Position=vec4(position.xy,0.,1.);
        }`,fragmentShader:`
        uniform sampler2D photo;
        uniform float depth;
        uniform vec2 contact,extent;
        uniform mat4 projectionMatrix;
        varying vec2 st;
        void main(){
          gl_FragColor=texture2D(photo,st);
          if(gl_FragColor.a<.005)discard;
          vec2 v=(st-contact)/extent;
          // Only the contact patch can go behind the held tile. Do not slice
          // the palm against the near rail with a single constant-depth plane.
          float d=mix(.065,depth-.025*clamp(v.y,-1.,1.),1.-smoothstep(.7,1.,length(v)));
          vec4 pos=projectionMatrix*vec4(0.,0.,-max(.045,d),1.);
          gl_FragDepth=.5+.5*pos.z/pos.w;
          #include <colorspace_fragment>
        }`}),g=new Rt(new un(2,2),p);return g.frustumCulled=!1,g.renderOrder=40,g.visible=!1,i.add(g),{mesh:g,uniforms:f}});function l(){a=null,s=null,o=0;for(let f of c)f.mesh.visible=!1}function h(f,p,g,m,x,d,_){let y=Math.min(1,896/Math.max(g,m)),v=Math.round(g*y),b=Math.round(m*y);if(t.width!==v||t.height!==b||!r){l(),t.width=v,t.height=b,r=xf(v*b);for(let w of c)w.tex?.dispose(),w.tex=new pr(new Uint8Array(v*b*4),v,b),w.tex.colorSpace=Pt,w.tex.magFilter=w.tex.minFilter=tn,w.uniforms.photo.value=w.tex}if(!x.length&&(!_||d<o))return;n.setTransform(v/g,0,0,b/m,0,0),p.draw(n);let S=n.getImageData(0,0,v,b).data;if(!x.length){_&&(s=a,a=S,o=d+.35);return}let E=e.quaternion.clone().invert();for(let[w,M]of x.entries()){let T=c[w],A=T.uniforms;if(M.time!==d)continue;let C=M.p.map(R=>({x:R.x*v/g,y:R.y*b/m})),I=mf(S,v,b,C,M.span*y,_?s:null,T.tex.image.data,r);if(T.mesh.visible=I,!I)continue;T.tex.needsUpdate=!0;let L=M.target;if(M.pinched&&L&&L.owner===M.key){let R=new V(L.x,L.y,L.z).sub(e.position).applyQuaternion(E);A.depth.value=Math.max(.07,-R.z-.013);let U=.042*e.userData.f/A.depth.value;A.contact.value.set(M.cursor.x/g,M.cursor.y/m),A.extent.value.set(U/g,U/m)}else A.depth.value=.065,A.contact.value.set(-5,-5)}}function u(f,p){for(let[g,m]of c.entries())(!f[g]||p-f[g].time>.14)&&(m.mesh.visible=!1)}return{reset:l,capture:h,expire:u}}var Us=new V;function dn(i,e,t,n,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),c=Math.PI/4;Us.copy(e),Us[n]=0,Us.normalize();let l=.5*s/(s+o),h=1-Us.angleTo(i)/c;return Math.sign(Us[t])===1?h*l:o/(s+o)+l+l*(1-h)}var Hi=class i extends hn{constructor(e=1,t=1,n=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new V,l=new V,h=new V(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,m=new V,x=.5/s;for(let d=0,_=0;d<u.length;d+=3,_+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*a,u[d+1]=h.y*Math.sign(c.y)+l.y*a,u[d+2]=h.z*Math.sign(c.z)+l.z*a,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/g)){case 0:m.set(1,0,0),p[_+0]=dn(m,l,"z","y",a,n),p[_+1]=1-dn(m,l,"y","z",a,t);break;case 1:m.set(-1,0,0),p[_+0]=1-dn(m,l,"z","y",a,n),p[_+1]=1-dn(m,l,"y","z",a,t);break;case 2:m.set(0,1,0),p[_+0]=1-dn(m,l,"x","z",a,e),p[_+1]=dn(m,l,"z","x",a,n);break;case 3:m.set(0,-1,0),p[_+0]=1-dn(m,l,"x","z",a,e),p[_+1]=1-dn(m,l,"z","x",a,n);break;case 4:m.set(0,0,1),p[_+0]=1-dn(m,l,"x","y",a,e),p[_+1]=1-dn(m,l,"y","x",a,t);break;case 5:m.set(0,0,-1),p[_+0]=dn(m,l,"x","y",a,e),p[_+1]=1-dn(m,l,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function vf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,c=new Ct,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in a){let u=_f(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let m=0;m<s[h].length;++m)p.push(s[h][m][f]);let g=_f(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function _f(i){let e,t,n,r=-1,a=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let s=new e(a),o=new Ft(s,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let m=h.getComponent(f,g);o.setComponent(f+u,g,m)}}else s.set(h.array,c);c+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function Fl(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),r=i.getAttribute("position"),a=n?n.count:r.count,s=0,o=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=o.length;_<y;_++){let v=o[_],b=i.attributes[v];c[v]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let S=i.morphAttributes[v];S&&(l[v]||(l[v]=[]),S.forEach((E,w)=>{let M=new E.array.constructor(E.count*E.itemSize);l[v][w]=new E.constructor(M,E.itemSize,E.normalized)}))}let p=e*.5,g=Math.log10(1/e),m=Math.pow(10,g),x=p*m;for(let _=0;_<a;_++){let y=n?n.getX(_):_,v="";for(let b=0,S=o.length;b<S;b++){let E=o[b],w=i.getAttribute(E),M=w.itemSize;for(let T=0;T<M;T++)v+=`${~~(w[u[T]](y)*m+x)},`}if(v in t)h.push(t[v]);else{for(let b=0,S=o.length;b<S;b++){let E=o[b],w=i.getAttribute(E),M=i.morphAttributes[E],T=w.itemSize,A=c[E],C=l[E];for(let I=0;I<T;I++){let L=u[I],R=f[I];if(A[R](s,w[L](y)),M)for(let U=0,z=M.length;U<z;U++)C[U][R](s,M[U][L](y))}}t[v]=s,h.push(s),s++}}let d=i.clone();for(let _ in i.attributes){let y=c[_];if(d.setAttribute(_,new y.constructor(y.array.slice(0,s*y.itemSize),y.itemSize,y.normalized)),_ in l)for(let v=0;v<l[_].length;v++){let b=l[_][v];d.morphAttributes[_][v]=new b.constructor(b.array.slice(0,s*b.itemSize),b.itemSize,b.normalized)}}return d.setIndex(h),d}var It=Math.PI,n_=It*2,pn=.747;function Bl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Ci(n);return r.colorSpace=Pt,r.anisotropy=8,r}function zt(i,e,t=.52,n=0,r=null){let a=new vs({color:e,roughness:t,metalness:n,map:r});return a.name=i,a}function $t(i,e,t=0,n=0,r=0,a=0){let s=new Cn;return s.name=e,s.position.set(t,n,r),s.rotation.y=a,i.add(s),s}function Qn(i,e,t,n=0,r=0,a=0,s=0,o=0,c=0){let l=new Rt(e,t);return l.position.set(n,r,a),l.rotation.set(s,o,c),l.castShadow=!t.transparent,l.receiveShadow=!0,i.add(l),l}var Ol=new Map;function kt(i,e,t,n,r,a,s,o,c,l=0,h=0,u=0){let f=[t,n,r,a].join("/");return Ol.has(f)||Ol.set(f,a?Fl(new Hi(t,n,r,1,a)):new hn(t,n,r)),Qn(i,Ol.get(f),e,s,o,c,l,h,u)}function Ns(i,e,t,n,r,a=0,s=0,o=64){return Qn(i,new cs(t,t,n,o),e,a,r,s)}function yf(i,e,t,n,r){return Qn(i,new _s(t,n,8,72),e,0,r,0,It/2)}function Ko(i,e,t,n=!1){let r=[],a=[],s=[];for(let l=0;l<t.length;l++){let[h,u,f]=t[l];for(let p=0;p<36;p++){let g=Math.floor(p/9),m=(g+p%9/8)*It/2,x=(g===0||g===3?1:-1)*(h-u)+Math.cos(m)*u,d=(g<2?1:-1)*(h-u)+Math.sin(m)*u;if(r.push(x,f,d),a.push(x+.5,.5-d),l){let _=(l-1)*36+p,y=(l-1)*36+(p+1)%36;s.push(_,_+36,y,y,_+36,y+36)}}}if(n){let l=(t.length-1)*36;for(let h=1;h<35;h++)s.push(0,h,h+1,l,l+h+1,l+h)}let c=new Ct;c.setAttribute("position",new at(r,3)),c.setAttribute("uv",new at(a,2)),c.setIndex(s),c.computeVertexNormals(),Qn(i,c,e)}function di(i){let e=new Map;i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh)return;let r=n.geometry.clone().applyMatrix4(new nt().multiplyMatrices(t,n.matrixWorld));e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(r.index?r.toNonIndexed():r)}),i.clear();for(let[n,r]of e){let a=Fl(vf(r),1e-6),s=Qn(i,a,n);s.name=n.name}}function i_(i,e,t){let n=11,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,a=i.createImageData(e,t);for(let s=0;s<a.data.length;s+=4){let o=(r()+r()-1)*31;a.data.set([44+o,95+o,147+o,255],s)}i.putImageData(a,0,0),i.translate(e/2,t/2),i.scale(e,t);for(let s=0;s<4;s++){let o=i.createLinearGradient(0,.41,0,.494);o.addColorStop(0,"#00204100"),o.addColorStop(1,"#00122d9a"),i.fillStyle=o,i.fillRect(-.5,.41,1,.09),i.rotate(It/2)}}function r_(i,e){i.translate(e/2,e/2),i.scale(e/2,e/2);let t=(n,r)=>{i.beginPath(),i.arc(0,0,n,0,n_),i.fillStyle=r,i.fill()};t(1,"#10141a"),t(.975,"#998367"),t(.965,"#202732"),t(.94,"#10151b");for(let n=0;n<4;n++){i.save(),i.translate(0,.706),i.fillStyle="#eacb98",i.textAlign="center",i.textBaseline="middle",i.font="bold 100px KaiTi,serif",i.save(),i.scale(.002,.002),i.fillText("\u6771\u5357\u897F\u5317"[n],0,0),i.restore();for(let r=-3;r<4;r++)i.fillStyle=r===0?"#ffe6ae":"#b29971",i.fillRect(.036*r-.006,.154,.012,r===0?.05:.024);i.restore(),i.rotate(It/2)}}function s_(){let i=Bl(1024,1152,(e,t,n)=>{e.fillStyle="#fffdf1",e.fillRect(0,0,t,n);for(let r=1;r<=42;r++)e.save(),e.translate(((r-1)%8+.5)*128,(Math.floor((r-1)/8)+.5)*192),e.scale(122,140),Q.drawFace(e,r),e.restore()});return zt("FaceInk",16777215,.4,0,i)}function a_(i){let e=new un(.029,.0405),t=e.attributes.uv;for(let n=0;n<4;n++)t.setXY(n,((i-1)%8+t.getX(n))/8,1-(Math.floor((i-1)/8)+1-t.getY(n))/6);return e}function o_(i,e,t,n,r,a,s){let o=$t(i,e,t,.015,n);kt(o,s,.021,.021,.021,.003,0,0,0);let c=[[0,0],[-It/2,0],[0,It/2],[0,-It/2],[It/2,0],[0,It]];return[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]].forEach((h,u)=>{let f=$t(o,"side");f.rotation.set(...c[u],0);for(let p of h)Qn(f,new gr(u===0?.003:.00152,12),u===0||u===3?a:r,(p%3-1)*.0055,(Math.floor(p/3)-1)*.0055,.01052)}),di(o),o}function bf(i=!1){let e=new Cn;e.name="Quejing";let t=$t(e,"Legs"),n=$t(e,"Body"),r=$t(e,"Console",0,pn,0),a=zt("Graphite",2171946,.32,.15),s=zt("Rubber",856860,.67),o=zt("Champagne",15062207,.39,.12),c=zt("Satin",15984601,.36,.14),l=zt("Brass",14265709,.29,.5),h=zt("Bronze",10056262,.41,.3),u=zt("Recess",860993),f=zt("BlueBack",2842812,.24),p=zt("Porcelain",16776171,.3),g=zt("Indigo",1319227),m=zt("Vermilion",13513768,.26),x=zt("Wool",16777215,.98,0,Bl(1024,1024,i_)),d=s_(),_=zt("Lens",11790079,.12,.05);_.transparent=!0,_.opacity=.19,_.depthWrite=!1;let y=new vr;y.moveTo(-.421,-.421),y.lineTo(.421,-.421),y.lineTo(.421,.421),y.lineTo(-.421,.421),y.closePath();for(let R=0;R<4;R++){let U=new Ri,z=R*It/2;[[-.38,-.298],[.2459,-.298],[.2459,-.246],[-.38,-.246]].forEach(([H,$],K)=>{U[K?"lineTo":"moveTo"](H*Math.cos(z)-$*Math.sin(z),H*Math.sin(z)+$*Math.cos(z))}),U.closePath(),y.holes.push(U);let B=$t(n,"Channel",0,pn,0,z);for(let H of[-1,1])kt(B,s,.626,.065,.002,0,-.067,-.0328,.272+H*.027),kt(B,s,.002,.065,.052,0,-.067+H*.314,-.0328,.272);kt(B,s,.626,.002,.052,0,-.067,-.065,.272)}let v=new gs(y),b=v.attributes.uv;for(let R=0;R<b.count;R++)b.setXY(R,b.getX(R)/.842+.5,b.getY(R)/.842+.5);Qn(n,v,x,0,pn,0,-It/2),Ko(n,s,[[.422,.047,.596],[.448,.057,.604],[.448,.057,.614]],!0),Ko(n,o,[[.442,.054,.605],[.453,.059,.61],[.458,.059,.619],[.479,.063,.736],[.48,.064,.743],[.411,.016,.742]]),Ko(n,s,[[.479,.064,.739],[.481,.064,.742],[.481,.064,.747],[.416,.018,.747],[.416,.018,.739],[.479,.064,.739]]),Ko(n,a,[[.48,.064,.745],[.482,.065,.75],[.482,.065,.759],[.48,.064,.764],[.475,.06,.767],[.422,.02,.767],[.417,.017,.764],[.415,.016,.76],[.415,.016,.746],[.48,.064,.745]]);let S=[],E=[],w=[],M=[],T=0,A=[1,2,3,4,5,6,10,11,13,19,21,28,32,9,12,15,17,18,22,24,25,26,29,30,31,33,34,35,36,37,38,39,40,41,42,7,8,14,16,20,23,27];function C(R,U,z,B,H,$=1,K=0){let te=$t(R,"Tile",U,z,B,K);te.rotation.order="YXZ",te.rotation.x=H==="down"?It/2:H==="up"?-It/2:0,kt(te,p,.033,.045,.016,.0024,0,0,.003),kt(te,f,.03296,.04496,.0076,.0017,0,0,-.0072),H!=="down"&&Qn(te,a_($),d,0,0,.01104),T++}for(let R=0;R<4;R++){let U=R*It/2,z=$t(t,"Leg",0,0,0,U),B=$t(n,"Side",0,0,0,U),H=(Z,re,Y,q,ce,se,he,ge,Xe)=>kt(z,Z,re,.589,Y,q,ce,se,he,ge,0,Xe);H(o,.083,.083,.012,.347,.317,.347,.08,-.08),H(h,.045,.004,.0014,.348,.317,.389,.08,-.08),H(h,.004,.045,.0014,.389,.317,.348,.08,-.08),kt(z,a,.085,.026,.085,.006,.324,.013,.324),kt(z,l,.084,.005,.084,.002,.324,.027,.324),kt(z,s,.095,.011,.095,.003,.371,.593,.371);for(let Z of[-1,1])kt(B,h,.00125,.13,.001,3e-4,Z*.258,.675,.469,.177),kt(B,l,.018,7e-4,.007,3e-4,Z*.174,pn+36e-5,.19);let $=$t(e,"Slot"+R,0,pn,0,U);kt($,u,.625,.003,.0517,2e-4,-.067,-.0014,.272),kt($,zt("Tray",2906504,.89),.623,6e-4,.049,2e-4,-.067,38e-5,.272),w.push($),di($);let K=$t(e,"Wall"+R,0,pn,0,U),te=$t(e,"Hand"+R,0,pn,0,U);for(let Z=0;Z<11;Z++)for(let re=0;re<2;re++)C(K,(Z-5)*.034-.064,.012+.0222*re,.272,"down");for(let Z=0;Z<13;Z++)C(te,(Z-6)*.034,.0225,.37,"standing",A[(R*13+Z)%A.length]);C(te,.029,.011,.126,"up",[8,16,13,25][R],R*.09-.13),di(K),di(te),S.push(K),E.push(te);let J=$t(r,"Switch",0,0,0,U+It/4);kt(J,m,.021,.004,.014,.0019,0,.004,.055);for(let Z=-1;Z<=1;Z++)kt(J,c,.009,4e-4,8e-4,18e-5,0,.0061,.055+Z*.002)}di(t),di(n),Ns(r,s,.079,.004,6e-4),Ns(r,l,.077,.002,.002);let I=zt("Compass",16777215,.42,0,Bl(512,512,r_));Qn(r,new gr(.076,96),I,0,.0031,0,-It/2),Ns(r,s,.0375,.004,.003),yf(r,l,.037,.002,.006),Ns(r,u,.035,.001,.005),yf(r,c,.033,9e-4,.026),Ns(r,_,.034,.023,.016),di(r);for(let R=0;R<2;R++){let U=o_(e,"Die"+R,R?.014:-.014,R?-.004:.004,g,m,p);U.position.y+=pn+.001,U.rotation.set(R?It/2:0,R?.32:-.19,0,"YXZ"),M.push(U)}if(i)for(let R of[...S,...E])e.remove(R);if(T!==144)throw Error("tile count");function L(){return S.map((R,U)=>{let z=$t(e,"FullWall"+U,0,pn,0,R.rotation.y);for(let B=0;B<18;B++)for(let H=0;H<2;H++)C(z,(B-8.5)*.034-.067,.012+.0222*H,.272,"down");return di(z),z})}return{root:e,body:n,base:t,panel:r,walls:S,hands:E,dice:M,slots:w,blue:f,porcelain:p,fullWalls:L,face:d}}function Mf(i){let e=new is,t=new Nt(44,1,.018,10),n=new Go({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio,2));let r=bf(!0);r.root.position.y=-pn,r.base.visible=!1,e.add(r.root),e.add(new Ms(16775935,11719935,1.82));let a=new ws(16774367,2.08);a.position.set(-.4,1,.32),e.add(a);let s=(E,w,M=144)=>{let T=new rs(E,w,M);return T.frustumCulled=!1,e.add(T),T},o=s(new Hi(.033,.045,.016,1,.0024),r.porcelain),c=s(new Hi(.03296,.04496,.0076,1,.0017),r.blue),l=new un(.029,.0405),h=new ci(new Float32Array(288),2);l.setAttribute("shift",h),r.face.onBeforeCompile=E=>{E.vertexShader=`attribute vec2 shift;
`+E.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(vMapUv+shift)/vec2(8.,6.);`)};let u=s(l,r.face),f=document.createElement("canvas");f.width=f.height=64;let p=f.getContext("2d");p.filter="blur(5px)",p.fillRect(9,9,46,46);let g=s(new un(1,1),new Ai({map:new Ci(f),transparent:!0,opacity:.38,depthWrite:!1})),m=new St,x=new nt,d=new nt,_=new ss(new ls(new hn(1,1,1)),new xr({color:16768887})),y=[_,_.clone(),_.clone(),_.clone()];e.add(...y);let v=0;function b(E,w,M,T){r.blue.color.set(T?1276260:2644404);for(let A of E.tiles){let C=A.n,I=E.visual(A,w);m.position.set(I.x,I.y-M,I.z),m.rotation.set(I.face*Math.PI/2,I.turn*Math.PI/2,0,"YXZ"),m.scale.setScalar(1),m.updateMatrix();for(let[R,U]of[[o,.003],[c,-.0072],[u,.01105]])R.setMatrixAt(C,x.multiplyMatrices(m.matrix,d.makeTranslation(0,0,U)));h.setXY(C,(A.id-1)%8,5-Math.floor((A.id-1)/8));let L=A.y-A.h;m.position.set(A.x+.002+L*.13,.001,A.z+.001-L*.09),m.rotation.set(-Math.PI/2,0,0),m.scale.set(A.w*2.9+L*.15,A.l*2.9+L*.15,1),m.updateMatrix(),g.setMatrixAt(C,m.matrix)}for(let A of[o,c,u,g])A.instanceMatrix.needsUpdate=!0;h.needsUpdate=!0;for(let A of r.slots)A.position.y=pn-M;y.forEach((A,C)=>{let I=E.selected[C];A.visible=!!I&&I.owner===null&&M===0,I&&(A.position.set(I.x,I.y,I.z),A.scale.set(2*I.w+.001,2*I.h+.001,2*I.l+.001))}),v>0&&(v=Math.max(0,v-w),r.dice.forEach((A,C)=>{A.rotation.set(v*v*23+A.userData.x,C*.7,v*v*18+A.userData.z,"YXZ")})),n.render(e,t)}function S(){v=.84,r.dice.forEach(E=>{let[w,M]=[[0,0],[1,0],[2,0],[3,0],[0,1],[0,-1]][Math.floor(Math.random()*6)];E.userData.x=w*Math.PI/2,E.userData.z=M*Math.PI/2})}return{camera:t,renderer:n,draw:b,roll:S,hand:gf(e,t)}}var qe=i=>document.getElementById(i),mt=qe("cam"),Wi=qe("view"),Et=qe("ui").getContext("2d"),Lr=qe("start"),Je=new $o,Dr=Q.createSound(),c_=new Af.AR.Detector,xn=document.createElement("canvas"),Sf=xn.getContext("2d",{willReadFrequently:!0}),Fs=new Map;Je.sit();var wn,jo=!0,Qo=!0,gn=null,tc=-1,pi=!1,Lt,ot="practice",mi,zl,Gi="",Fn=[],ut=!1,wf=0,ec=-1,Vl=-1,Rr=0,bt=0,Tn,mn,Vt,Hl=!1,Os=-2,ic=0,Cf="",kl=!1,Tf=!1,Ir=0;function Rf(i,e=2){Cf=i,ic=performance.now()/1e3+e}function xi(){for(let i of Je.grips.keys())Je.release(i,!1);Je.tracks=[],Fs.clear(),Lt?.hand.reset()}function If(i){let e=Lt.camera;e.userData.f=i,e.fov=2*Math.atan(mn/(2*i))*180/Math.PI,e.aspect=Tn/mn,e.updateProjectionMatrix()}function Pr(){Tn=innerWidth,mn=innerHeight,Lt.renderer.setSize(Tn,mn,!1);let i=Math.min(devicePixelRatio,2);if(qe("ui").width=Tn*i,qe("ui").height=mn*i,Et.setTransform(i,0,0,i,0,0),xi(),Fn=[],Rr=0,ut=!1,wn=new Xo(Tn,mn),gn=null,tc=-1,ec=-1,pi=!1,Vl=-1,Ir=0,Qo=!0,document.body.classList.remove("minimal"),qe("perspective").hidden=ot!=="practice",qe("tip").textContent="",ic=0,ot==="practice")Wl(),ut=!0;else if(mt.videoWidth){Vt=Q.cameraView(mt,Tn,mn,!1),If(Vi(Vt.width,Vt.height));let e=(ot==="marker"?720:640)/Math.max(mt.videoWidth,mt.videoHeight);xn.width=Math.round(mt.videoWidth*e),xn.height=Math.round(mt.videoHeight*e)}}function Wl(){let i=wn.camera(ot==="practice"?0:Vi(Vt.width,Vt.height));If(i.f),l_(i,1),qe("perspective").textContent=wn.zoom>1?"\u8FD1\u770B":"\u5EA7\u4F4D"}function l_(i,e){Lt.camera.position.lerp(i.p,e),Lt.camera.quaternion.slerp(i.q,e)}function rc(i,e){let t=Lt.camera,n=t.userData.f;return{o:t.position.toArray(),d:new V((i-Tn/2)/n,(mn/2-e)/n,-1).applyQuaternion(t.quaternion).toArray()}}function Pf(){let{width:i,height:e}=xn;return Sf.drawImage(mt,0,0,i,e),Sf.getImageData(0,0,i,e)}function Lf(i,e){try{gn=new qo(Pf(),i,e),Rr=0,tc=-1,pi=!1,ic=0}catch(t){gn=null,Fn=[],Rf(t.message,3)}}function nc(){Ir||(Ir=bt),pi=!0,bt-Ir>1.35&&(ut&&xi(),Rr=0,ut=!1)}function h_(){if(ot!=="marker"&&!gn||bt-Vl<.033)return;if(mt.currentTime===tc){bt-ec>.24&&nc();return}tc=mt.currentTime,Vl=bt;let i=Pf(),e;if(ot==="marker"){let t=c_.detect(i).find(n=>n.id===23&&n.hammingDistance<=2);t&&(e=Ls(t.corners,i.width,i.height,.16,.151),e?.error>3&&(e=null))}else e=gn.track(i);if(!e){nc();return}if(Rr&&wn.raw){let t=e.p.distanceTo(wn.raw.p),n=e.q.angleTo(wn.raw.q),r=Bo.clamp(Math.max(t*65,n*75),.32,1);e.p=wn.raw.p.clone().lerp(e.p,r),e.q=wn.raw.q.clone().slerp(e.q,r)}if(wn.register(e),!ut)Wl(),Rr++,ut=Rr>=2;else{let t=Math.max(.001,bt-ec),n=1-Math.exp(-t*13);Lt.camera.position.lerp(e.p,n),Lt.camera.quaternion.slerp(e.q,n)}ec=bt,Ir=0,ut&&(pi=!1)}function u_(){return Dl(xn.width,xn.height).map(e=>Vt.point({x:e.x/xn.width,y:e.y/xn.height}))}qe("lock").onclick=()=>{if(!ut){if(gn){gn=null,Fn=[],pi=!1;return}if(ot==="manual"){Fn=[];return}ot==="seat"&&mt.readyState>=2&&Lf(Dl(xn.width,xn.height),.68)}};async function f_(){if(!(mi||zl)){Gi="\u6B63\u5728\u8F7D\u5165\u53CC\u624B\u8BC6\u522B",zl=!0;try{mi=await Q.createVision(i=>{Gi="\u53CC\u624B\u8BC6\u522B "+i+"%"},2),Gi=""}catch(i){Gi="\u624B\u52BF\u8F7D\u5165\u5931\u8D25 \xB7 \u53EF\u89E6\u5C4F",console.error(i)}finally{zl=!1}}}function d_(i,e,t){if(!e||e.length!==21)return;let n=0,r=0;for(let[s,o]of[[0,5],[0,9],[0,17],[5,17],[5,9],[9,17],[0,13]])for(let c of["x","y"]){let l=c==="x"?Tn/2:mn/2,h=(i[s][c]-l)/t,u=(i[o][c]-l)/t;n+=(h-u)*(e[s][c]-e[o][c]-h*e[s].z+u*e[o].z),r+=(h-u)**2}let a=n/r;if(a>.11&&a<2.4)return e.map(s=>a+s.z)}function p_(){let i=mi.sample(mt,Vt,bt*1e3);i&&(Je.observe(i.map(e=>{let t=e.points.map(n=>({...Vt.point(n),z:n.z*Vt.width}));return{p:t,r:t.map(n=>rc(n.x,n.y)),side:e.side,estimated:d_(t,e.world,Lt.camera.userData.f)}}),bt),jo&&Lt.hand.capture(mt,Vt,Tn,mn,Je.tracks,bt,!1))}function Gl(){mt.srcObject?.getTracks().forEach(i=>i.stop()),mt.srcObject=null,mt.style.visibility="hidden",Vt=null}async function Df(i){if(!kl){if(Dr.unlock(),qe("error").textContent="",i==="practice"){Gl(),ot=i,Pr(),Lr.close();return}kl=!0;try{if(!navigator.mediaDevices?.getUserMedia)throw Error("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u7F51\u9875");(!mt.srcObject||mt.srcObject.getVideoTracks()[0]?.readyState!=="live")&&(mt.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1})),await mt.play(),ot=i,mt.style.visibility="visible",Pr(),Lr.close(),f_()}catch(e){Gl(),ot="practice",Pr(),qe("error").textContent=e.name==="NotAllowedError"?"\u76F8\u673A\u672A\u83B7\u5141\u8BB8\uFF0C\u8BF7\u5728 Safari \u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u3002":"\u65E0\u6CD5\u6253\u5F00\u76F8\u673A \xB7 "+e.message}finally{kl=!1}}}function Ef(i,e,t){Et.beginPath(),Et.arc(i.x,i.y,t,0,Math.PI*2),Et.strokeStyle=e,Et.lineWidth=2.5,Et.stroke()}function m_(){document.body.classList.toggle("calibrating",!ut&&ot==="manual");let i=Lr.open||qe("guide").open,e=ot==="practice"?"\u89E6\u5C4F\u7EC3\u4E60":ot==="marker"?"\u5B9A\u4F4D\u5361":"\u684C\u9762\u8DDF\u8E2A";qe("lock").hidden=ut||ot==="marker"||ot==="practice"||!!gn&&!pi,qe("lock").textContent=gn?"\u91CD\u65B0\u5B9A\u4F4D":ot==="manual"?"\u91CD\u9009\u56DB\u89D2":"\u56FA\u5B9A\u5728\u8FD9\u91CC",document.body.classList.toggle("placing",!ut);let t=ot==="practice"?"\u70B9\u724C\u9009\u4E2D \xB7 \u62D6\u52A8\u53E0\u724C \xB7 \u70B9\u4E2D\u592E\u6447\u9AB0":Gi||"\u634F\u5408\u6293\u724C \xB7 \u8F6C\u8155\u7FFB\u724C\u6216\u7ACB\u724C";if(!ut&&ot==="seat"&&!gn&&Vt)t="\u628A\u865A\u7EBF\u6846\u5BF9\u51C6\u6709\u7EB9\u7406\u7684\u6C34\u5E73\u684C\u9762\uFF0C\u624B\u5148\u79FB\u5F00",Et.save(),Et.beginPath(),u_().forEach((s,o)=>o?Et.lineTo(s.x,s.y):Et.moveTo(s.x,s.y)),Et.closePath(),Et.fillStyle="#72ffda1c",Et.fill(),Et.strokeStyle="#b9ffea",Et.setLineDash([7,5]),Et.lineWidth=2,Et.stroke(),Et.restore();else if(!ut&&ot==="manual"&&!gn){t="\u70B9\u9009\u65B9\u5F62\u684C\u9762\u7684"+["\u5DE6\u4E0A\u89D2","\u53F3\u4E0A\u89D2","\u53F3\u4E0B\u89D2","\u5DE6\u4E0B\u89D2"][Fn.length]+"\u3000"+(Fn.length+1)+"/4";for(let s of Fn)Ef(s,"#f9cd7a",7)}else ut||(t=ot==="marker"?"\u8BF7\u5BF9\u51C6\u684C\u9762\u4E2D\u5FC3\u7684\u5B9A\u4F4D\u5361\uFF0C\u9732\u51FA\u56DB\u89D2":pi?"\u8DDF\u8E2A\u6682\u5931 \xB7 \u6B63\u5728\u4FDD\u7559\u4E0A\u6B21\u4F4D\u7F6E":"\u6B63\u5728\u786E\u8BA4\u684C\u9762");let n=[...Je.grips.values()],r=n.some(s=>s.dock);qe("stand").classList.toggle("dock",r),qe("out").disabled=!ut||n.length>1||(n[0]?.group.length??Je.selected.length)!==1;for(let s of["one","four"])qe(s).disabled=!!n.length;qe("tip").textContent=!ut&&pi?t:r?"\u677E\u624B\u6446\u5230\u9762\u524D":bt<ic?Cf:!ut||Gi&&ot!=="practice"?t:"",document.body.classList.toggle("playing",ut&&!i);let a=[...Je.grips.values()].reduce((s,o)=>s+o.group.length,0);if(qe("state").textContent=e+" \xB7 "+(ut?a?"\u624B\u6301 "+a+" \u5F20":ot==="practice"?"\u5DF2\u6293 "+Je.count+" \u6B21":Je.tracks.length+" \u53EA\u624B":"\u5B9A\u4F4D\u4E2D"),!i){for(let s of Je.tracks)if(s.target&&!s.pinched&&bt-s.time<.14){let o=!Je.four||Je.quartet(s.target).length===4;Ef(s.cursor,o?"#ffcd60":"#f59386",6)}}}function Uf(i){bt=i/1e3;let e=Math.min(.07,bt-wf);wf=bt,Et.clearRect(0,0,Tn,mn);let t=Lr.open||qe("guide").open;if(ot!=="practice"&&mt.readyState>=2&&Vt&&!t&&(h_(),ut&&mi&&Ir===0&&bt-Os>.8))try{p_()}catch(n){mi.close(),mi=null,Gi="\u8BC6\u522B\u6682\u505C \xB7 \u91CD\u65B0\u5B9A\u4F4D\u53EF\u91CD\u8BD5",console.warn(n)}ot!=="practice"&&mt.readyState<2&&ut&&nc(),Je.note&&(Rf(Je.note,1.2),Je.note=""),Je.expire(bt),Je.step(e),Je.sound&&(Dr.play(Je.sound),Je.sound=""),ut?(Lt.hand.expire(Je.tracks,bt),Lt.draw(Je,e,.055*(1-Bo.smoothstep(bt-Os,0,.8)),Hl)):Tf&&Lt.renderer.clear(),Tf=ut,m_(),requestAnimationFrame(Uf)}function x_(i){if(!(gn||!Vt)&&(Fn.push(i),Fn.length===4)){let e=Fn.map(t=>({x:((t.x-Tn/2)/Vt.width+.5)*xn.width,y:((t.y-mn/2)/Vt.height+.5)*xn.height}));Lf(e,.964)}}Wi.onpointerdown=i=>{Dr.unlock();let e={x:i.clientX,y:i.clientY};if(!ut){ot==="manual"&&x_(e);return}if(bt-Os<.8)return;let t="tap"+i.pointerId,n=rc(e.x,e.y),r=jn(n,.012);if(r&&Math.hypot(r.x,r.z)<.078){Lt.roll(),Dr.play("hit");return}Je.grab(t,n)?(Wi.setPointerCapture(i.pointerId),Fs.set(i.pointerId,{key:t,...e})):!Je.note&&!Je.pick(n)&&(Qo=!Qo,document.body.classList.toggle("minimal",!Qo))};Wi.onpointermove=i=>{let e=Fs.get(i.pointerId);e&&Je.move(e.key,rc(i.clientX,i.clientY))};function g_(i){let e=Fs.get(i.pointerId);if(!e)return;Fs.delete(i.pointerId);let t=Je.grips.get(e.key);t&&i.type==="pointerup"&&Math.hypot(i.clientX-e.x,i.clientY-e.y)>8&&(Je.move(e.key,rc(i.clientX,i.clientY)),Je.carry(t,.016,!0)),Je.release(e.key,i.type==="pointerup")}Wi.onpointerup=Wi.onlostpointercapture=Wi.onpointercancel=g_;qe("setup").onclick=()=>{xi(),Lr.showModal()};qe("help").onclick=()=>{xi(),qe("guide").showModal()};qe("back").onclick=()=>qe("guide").close();qe("perspective").onclick=()=>{!ut||ot!=="practice"||(xi(),wn.zoom=wn.zoom===1?1.16:1,Wl())};qe("matte").onclick=()=>{jo=!jo,Lt.hand.reset(),qe("matte").textContent=jo?"\u624B\u90E8\u906E\u6321\u5DF2\u5F00":"\u624B\u90E8\u906E\u6321\u5DF2\u5173"};for(let i of["seat","marker","manual","practice"])qe(i).onclick=()=>Df(i);function Xl(){qe("one").setAttribute("aria-pressed",String(!Je.four)),qe("four").setAttribute("aria-pressed",String(Je.four))}qe("one").onclick=()=>{Je.choose(!1),Xl()};qe("four").onclick=()=>{Je.choose(!0),Xl()};for(let i of["flip","stand","out"])qe(i).onclick=()=>{ut&&Je.action(i)};qe("audio").onclick=()=>{qe("audio").textContent=Dr.toggle()?"\u97F3\u6548\u5F00":"\u97F3\u6548\u5173"};qe("deal").onclick=()=>{!ut||bt-Os<.8||(xi(),qe("deal").textContent==="\u53D1\u724C"?(Je.sit(),qe("deal").textContent="\u6D17\u724C"):(Je.reset(),Hl=!Hl,qe("deal").textContent="\u53D1\u724C"),Os=bt,Dr.play("hit"),Xl())};addEventListener("resize",()=>{Lt&&Pr()});mt.onresize=()=>{ot!=="practice"&&Pr()};document.addEventListener("visibilitychange",()=>{document.hidden?(xi(),ot!=="practice"&&ut&&nc()):mt.srcObject&&mt.play().catch(()=>qe("setup").click())});addEventListener("pagehide",()=>{xi(),Gl(),mi?.close(),mi=null});addEventListener("pageshow",i=>{i.persisted&&Df("practice")});try{Lt=Mf(Wi),Pr(),requestAnimationFrame(Uf),Lr.showModal()}catch(i){qe("state").textContent="\u65E0\u6CD5\u542F\u52A8 3D\uFF0C\u8BF7\u542F\u7528 WebGL",console.error(i)}})();
