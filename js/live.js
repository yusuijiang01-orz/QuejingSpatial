(()=>{var ud=Object.create;var _h=Object.defineProperty;var fd=Object.getOwnPropertyDescriptor;var dd=Object.getOwnPropertyNames;var pd=Object.getPrototypeOf,md=Object.prototype.hasOwnProperty;var Tl=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var gd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of dd(e))!md.call(i,r)&&r!==t&&_h(i,r,{get:()=>e[r],enumerable:!(n=fd(e,r))||n.enumerable});return i};var vh=(i,e,t)=>(t=i!=null?ud(pd(i)):{},gd(e||!i||!i.__esModule?_h(t,"default",{value:i,enumerable:!0}):t,i));var yh=Tl((hv,ea)=>{var F=F||{REVISION:"ALPHA"};(function(i){"use strict";var e=1192092896e-16,t=1e-37,n=256,r=512,a=1024,s=2048,o=4096,l=1,c=2,h=3,u=4,f=new Int32Array([-1,1,4,-1,4,-1,-1,-1,8,-1,-1,-1,-1,-1,-1,-1,8]),p=(function(){return function(A){return A&65280}})(),x=(function(){return function(A){return A&255}})(),m=(function(){return function(A){return f[(A&65280)>>8]}})(),g=0,d=1,_=2,y=3,v=1,b=1,S=2,E=(function(){function A(C,I){this.size=(C+7|0)&-8,typeof I>"u"?this.buffer=new ArrayBuffer(this.size):(this.buffer=I,this.size=I.length),this.u8=new Uint8Array(this.buffer),this.i32=new Int32Array(this.buffer),this.f32=new Float32Array(this.buffer),this.f64=new Float64Array(this.buffer)}return A})(),w=(function(){function A(C,I,L,R){this.type=p(L)|0,this.channel=x(L)|0,this.cols=C|0,this.rows=I|0,typeof R>"u"?this.allocate():(this.buffer=R,this.data=this.type&n?this.buffer.u8:this.type&r?this.buffer.i32:this.type&a?this.buffer.f32:this.buffer.f64)}return A.prototype.allocate=function(){delete this.data,delete this.buffer,this.buffer=new E(this.cols*m(this.type)*this.channel*this.rows),this.data=this.type&n?this.buffer.u8:this.type&r?this.buffer.i32:this.type&a?this.buffer.f32:this.buffer.f64},A.prototype.copy_to=function(C){for(var I=C.data,L=this.data,R=0,U=this.cols*this.rows*this.channel|0;R<U-4;R+=4)I[R]=L[R],I[R+1]=L[R+1],I[R+2]=L[R+2],I[R+3]=L[R+3];for(;R<U;++R)I[R]=L[R]},A.prototype.resize=function(C,I,L){typeof L>"u"&&(L=this.channel);var R=C*m(this.type)*L*I;R>this.buffer.size?(this.cols=C,this.rows=I,this.channel=L,this.allocate()):(this.cols=C,this.rows=I,this.channel=L)},A})(),M=(function(){function A(C){this.levels=C|0,this.data=new Array(C),this.pyrdown=F.imgproc.pyrdown}return A.prototype.allocate=function(C,I,L){for(var R=this.levels;--R>=0;)this.data[R]=new w(C>>R,I>>R,L)},A.prototype.build=function(C,I){typeof I>"u"&&(I=!0);var L=2,R=C,U=this.data[0];if(!I)for(var z=C.cols*C.rows;--z>=0;)U.data[z]=C.data[z];for(U=this.data[1],this.pyrdown(R,U);L<this.levels;++L)R=U,U=this.data[L],this.pyrdown(R,U)},A})(),T=(function(){function A(C,I,L,R,U){typeof C>"u"&&(C=0),typeof I>"u"&&(I=0),typeof L>"u"&&(L=0),typeof R>"u"&&(R=0),typeof U>"u"&&(U=-1),this.x=C,this.y=I,this.score=L,this.level=R,this.angle=U}return A})();i.U8_t=n,i.S32_t=r,i.F32_t=a,i.S64_t=s,i.F64_t=o,i.C1_t=l,i.C2_t=c,i.C3_t=h,i.C4_t=u,i.U8C1_t=n|l,i.U8C3_t=n|h,i.U8C4_t=n|u,i.F32C1_t=a|l,i.F32C2_t=a|c,i.S32C1_t=r|l,i.S32C2_t=r|c,i.EPSILON=e,i.FLT_MIN=t,i.COLOR_RGBA2GRAY=g,i.COLOR_RGB2GRAY=d,i.COLOR_BGRA2GRAY=_,i.COLOR_BGR2GRAY=y,i.BOX_BLUR_NOSCALE=v,i.SVD_U_T=b,i.SVD_V_T=S,i.get_data_type=p,i.get_channel=x,i.get_data_type_size=m,i.data_t=E,i.matrix_t=w,i.pyramid_t=M,i.keypoint_t=T})(F);(function(i){"use strict";var e=(function(){var t=(function(){function s(o){this.next=null,this.data=new F.data_t(o),this.size=this.data.size,this.buffer=this.data.buffer,this.u8=this.data.u8,this.i32=this.data.i32,this.f32=this.data.f32,this.f64=this.data.f64}return s.prototype.resize=function(o){delete this.data,this.data=new F.data_t(o),this.size=this.data.size,this.buffer=this.data.buffer,this.u8=this.data.u8,this.i32=this.data.i32,this.f32=this.data.f32,this.f64=this.data.f64},s})(),n,r,a=0;return{allocate:function(s,o){n=r=new t(o);for(var l=0;l<s;++l){var c=new t(o);r=r.next=c,a++}},get_buffer:function(s){var o=n;return n=n.next,a--,s>o.size&&o.resize(s),o},put_buffer:function(s){r=r.next=s,a++}}})();i.cache=e,e.allocate(30,640*4)})(F);(function(i){"use strict";var e=(function(){var t=new Int32Array(96);return{get_gaussian_kernel:function(n,r,a,s){var o=0,l=0,c=0,h=0,u=0,f=0,p=F.cache.get_buffer(n<<2),x=p.f32;if((n&1)==1&&n<=7&&r<=0)switch(n>>1){case 0:x[0]=1,f=1;break;case 1:x[0]=.25,x[1]=.5,x[2]=.25,f=1;break;case 2:x[0]=.0625,x[1]=.25,x[2]=.375,x[3]=.25,x[4]=.0625,f=1;break;case 3:x[0]=.03125,x[1]=.109375,x[2]=.21875,x[3]=.28125,x[4]=.21875,x[5]=.109375,x[6]=.03125,f=1;break}else for(h=r>0?r:((n-1)*.5-1)*.3+.8,u=-.5/(h*h);o<n;++o)l=o-(n-1)*.5,c=Math.exp(u*l*l),x[o]=c,f+=c;if(s&F.U8_t)for(f=256/f,o=0;o<n;++o)a[o]=x[o]*f+.5|0;else for(f=1/f,o=0;o<n;++o)a[o]=x[o]*f;F.cache.put_buffer(p)},perspective_4point_transform:function(n,r,a,s,o,l,c,h,u,f,p,x,m,g,d,_,y){var v=r,b=f,S=c,E=v*b*S,w=d,M=v*w,T=b*M,A=p,C=v*A,I=l,L=a,R=g,U=L*R,z=U*I,B=R*I*A,G=R*S,J=R*A,$=b*S,te=w*b,K=w*I,Z=A*I,re=1/(G-J-$+te-K+Z),Y=v*R,q=L*I,le=S*v,se=w*le,he=L*b,_e=U*A,Ze=L*A*I,O=S*w*b,Oe=w*L,Ne=-(T-E+C*I-I*M-U*b+z-B+G*b)*re,Ae=(E-T-Y*S+Y*A+z-b*q+K*b-B)*re,ye=v,qe=(-A*M+se+he*S-U*S+_e-Ze+K*A-O)*re,be=(-se+le*A-Oe*b+_e-Ze+Oe*I+O-G*A)*re,ze=L,at=(-C+le+he-q+J-G-te+K)*re,et=(-M+C+U-he+K-Z-G+$)*re;v=s,b=x,S=u,E=v*b*S,w=y,M=v*w,T=b*M,A=m,C=v*A,I=h,L=o,R=_,U=L*R,z=U*I,B=R*I*A,G=R*S,J=R*A,$=b*S,te=w*b,K=w*I,Z=A*I,re=1/(G-J-$+te-K+Z),Y=v*R,q=L*I,le=S*v,se=w*le,he=L*b,_e=U*A,Ze=L*A*I,O=S*w*b,Oe=w*L;var N=-(T-E+C*I-I*M-U*b+z-B+G*b)*re,P=(E-T-Y*S+Y*A+z-b*q+K*b-B)*re,W=v,ie=(-A*M+se+he*S-U*S+_e-Ze+K*A-O)*re,oe=(-se+le*A-Oe*b+_e-Ze+Oe*I+O-G*A)*re,ne=L,Ce=(-C+le+he-q+J-G-te+K)*re,pe=(-M+C+U-he+K-Z-G+$)*re;b=be-et*ze,S=Ne*be,E=Ne*ze,M=qe*Ae,T=ye*qe,C=Ae*at;var Pe=ye*at;R=1/(S-E*et-M+T*et+C*ze-Pe*be),z=-qe+ze*at;var Te=-qe*et+be*at;Z=-Ae+ye*et;var de=Ne-Pe;q=Ne*et-C,le=-Ae*ze+ye*be;var ve=E-T,De=S-M;Ze=b*R;var Ee=Z*R,xe=le*R,Fe=n.data;Fe[0]=N*Ze+P*(z*R)-W*(Te*R),Fe[1]=N*Ee+P*(de*R)-W*(q*R),Fe[2]=-N*xe-P*(ve*R)+W*(De*R),Fe[3]=ie*Ze+oe*(z*R)-ne*(Te*R),Fe[4]=ie*Ee+oe*(de*R)-ne*(q*R),Fe[5]=-ie*xe-oe*(ve*R)+ne*(De*R),Fe[6]=Ce*Ze+pe*(z*R)-Te*R,Fe[7]=Ce*Ee+pe*(de*R)-q*R,Fe[8]=-Ce*xe-pe*(ve*R)+De*R},qsort:function(n,r,a,s){var o=7,l,c,h,u,f=0,p=0,x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=t;if(!(a-r+1<=1))for(L[0]=r,L[1]=a;f>=0;)for(p=L[f<<1],x=L[(f<<1)+1],f--;;)if(g=x-p+1,g<=o){for(_=p+1;_<=x;_++)for(y=_;y>p&&s(n[y],n[y-1]);y--)l=n[y],n[y]=n[y-1],n[y-1]=l;break}else{for(I=0,b=p,E=x,M=p+(g>>1),g>40&&(v=g>>3,T=p,A=p+v,C=p+(v<<1),c=n[T],h=n[A],u=n[C],p=s(c,h)?s(h,u)?A:s(c,u)?C:T:s(u,h)?A:s(c,u)?T:C,T=M-v,A=M,C=M+v,c=n[T],h=n[A],u=n[C],M=s(c,h)?s(h,u)?A:s(c,u)?C:T:s(u,h)?A:s(c,u)?T:C,T=x-(v<<1),A=x-v,C=x,c=n[T],h=n[A],u=n[C],x=s(c,h)?s(h,u)?A:s(c,u)?C:T:s(u,h)?A:s(c,u)?T:C),T=p,A=M,C=x,c=n[T],h=n[A],u=n[C],M=s(c,h)?s(h,u)?A:s(c,u)?C:T:s(u,h)?A:s(c,u)?T:C,M!=b&&(l=n[M],n[M]=n[b],n[b]=l,M=b),p=S=b+1,x=w=E,c=n[M];;){for(;p<=x&&!s(c,n[p]);)s(n[p],c)||(p>S&&(l=n[S],n[S]=n[p],n[p]=l),I=1,S++),p++;for(;p<=x&&!s(n[x],c);)s(c,n[x])||(x<w&&(l=n[w],n[w]=n[x],n[x]=l),I=1,w--),x--;if(p>x)break;l=n[p],n[p]=n[x],n[x]=l,I=1,p++,x--}if(I==0){for(p=b,x=E,_=p+1;_<=x;_++)for(y=_;y>p&&s(n[y],n[y-1]);y--)l=n[y],n[y]=n[y-1],n[y-1]=l;break}for(g=Math.min(S-b,p-S),d=p-g|0,m=0;m<g;++m,++d)l=n[b+m],n[b+m]=n[d],n[d]=l;for(g=Math.min(E-w,w-x),d=E-g+1|0,m=0;m<g;++m,++d)l=n[p+m],n[p+m]=n[d],n[d]=l;if(g=p-S,d=w-x,g>1)d>1?g>d?(++f,L[f<<1]=b,L[(f<<1)+1]=b+g-1,p=E-d+1,x=E):(++f,L[f<<1]=E-d+1,L[(f<<1)+1]=E,p=b,x=b+g-1):(p=b,x=b+g-1);else if(d>1)p=E-d+1,x=E;else break}},median:function(n,r,a){for(var s,o=0,l=0,c=0,h=r+a>>1;;){if(a<=r)return n[h];if(a==r+1)return n[r]>n[a]&&(s=n[r],n[r]=n[a],n[a]=s),n[h];for(o=r+a>>1,n[o]>n[a]&&(s=n[o],n[o]=n[a],n[a]=s),n[r]>n[a]&&(s=n[r],n[r]=n[a],n[a]=s),n[o]>n[r]&&(s=n[o],n[o]=n[r],n[r]=s),l=r+1,s=n[o],n[o]=n[l],n[l]=s,c=a;;){do++l;while(n[r]>n[l]);do--c;while(n[c]>n[r]);if(c<l)break;s=n[l],n[l]=n[c],n[c]=s}s=n[r],n[r]=n[c],n[c]=s,c<=h?r=l:c>=h&&(a=c-1)}return 0}}})();i.math=e})(F);(function(i){"use strict";var e=(function(){return{identity:function(t,n){typeof n>"u"&&(n=1);for(var r=t.data,a=t.rows,s=t.cols,o=s+1|0,l=a*s,c=l;--l>=0;)r[l]=0;for(l=c,c=0;c<l;)r[c]=n,c=c+o},transpose:function(t,n){for(var r=0,a=0,s=n.rows,o=n.cols,l=0,c=0,h=0,u=n.data,f=t.data;r<s;c+=1,l+=o,r++)for(h=c,a=0;a<o;h+=s,a++)f[h]=u[l+a]},multiply:function(t,n,r){for(var a=0,s=0,o=0,l=0,c=0,h=0,u=0,f=0,p=n.cols,x=n.rows,m=r.cols,g=n.data,d=r.data,_=t.data,y=0;a<x;l+=p,a++)for(u=0,s=0;s<m;f++,u++,s++){for(h=u,c=l,y=0,o=0;o<p;c++,h+=m,o++)y+=g[c]*d[h];_[f]=y}},multiply_ABt:function(t,n,r){for(var a=0,s=0,o=0,l=0,c=0,h=0,u=0,f=n.cols,p=n.rows,x=r.rows,m=n.data,g=r.data,d=t.data,_=0;a<p;l+=f,a++)for(h=0,s=0;s<x;u++,s++){for(c=l,_=0,o=0;o<f;c++,h++,o++)_+=m[c]*g[h];d[u]=_}},multiply_AtB:function(t,n,r){for(var a=0,s=0,o=0,l=0,c=0,h=0,u=0,f=0,p=n.cols,x=n.rows,m=r.cols,g=n.data,d=r.data,_=t.data,y=0;a<p;l++,a++)for(u=0,s=0;s<m;f++,u++,s++){for(h=u,c=l,y=0,o=0;o<x;c+=p,h+=m,o++)y+=g[c]*d[h];_[f]=y}},multiply_AAt:function(t,n){for(var r=0,a=0,s=0,o=0,l=0,c=0,h=0,u=0,f=0,p=n.cols,x=n.rows,m=n.data,g=t.data,d=0;r<x;o+=x+1,l=c,r++)for(u=o,f=o,h=l,a=r;a<x;u++,f+=x,a++){for(c=l,d=0,s=0;s<p;s++)d+=m[c++]*m[h++];g[u]=d,g[f]=d}},multiply_AtA:function(t,n){for(var r=0,a=0,s=0,o=0,l=0,c=0,h=0,u=0,f=0,p=n.cols,x=n.rows,m=n.data,g=t.data,d=0;r<p;h+=p,r++)for(o=r,f=h+r,u=f,a=r;a<p;u++,f+=p,a++){for(l=o,c=a,d=0,s=0;s<x;l+=p,c+=p,s++)d+=m[l]*m[c];g[u]=d,g[f]=d}},identity_3x3:function(t,n){typeof n>"u"&&(n=1);var r=t.data;r[0]=r[4]=r[8]=n,r[1]=r[2]=r[3]=0,r[5]=r[6]=r[7]=0},invert_3x3:function(t,n){var r=t.data,a=n.data,s=r[4],o=r[8],l=r[5],c=r[7],h=r[0],u=h*s,f=h*l,p=r[3],x=r[1],m=p*x,g=r[2],d=p*g,_=r[6],y=_*x,v=_*g,b=1/(u*o-f*c-m*o+d*c+y*l-v*s);a[0]=(s*o-l*c)*b,a[1]=-(x*o-g*c)*b,a[2]=-(-x*l+g*s)*b,a[3]=-(p*o-l*_)*b,a[4]=(h*o-v)*b,a[5]=-(f-d)*b,a[6]=-(-p*c+s*_)*b,a[7]=-(h*c-y)*b,a[8]=(u-m)*b},multiply_3x3:function(t,n,r){var a=t.data,s=n.data,o=r.data,l=s[0],c=s[1],h=s[2],u=s[3],f=s[4],p=s[5],x=s[6],m=s[7],g=s[8],d=o[0],_=o[1],y=o[2],v=o[3],b=o[4],S=o[5],E=o[6],w=o[7],M=o[8];a[0]=l*d+c*v+h*E,a[1]=l*_+c*b+h*w,a[2]=l*y+c*S+h*M,a[3]=u*d+f*v+p*E,a[4]=u*_+f*b+p*w,a[5]=u*y+f*S+p*M,a[6]=x*d+m*v+g*E,a[7]=x*_+m*b+g*w,a[8]=x*y+m*S+g*M},mat3x3_determinant:function(t){var n=t.data;return n[0]*n[4]*n[8]-n[0]*n[5]*n[7]-n[3]*n[1]*n[8]+n[3]*n[2]*n[7]+n[6]*n[1]*n[5]-n[6]*n[2]*n[4]},determinant_3x3:function(t,n,r,a,s,o,l,c,h){return t*s*h-t*o*c-a*n*h+a*r*c+l*n*o-l*r*s}}})();i.matmath=e})(F);(function(i){"use strict";var e=(function(){var t=function(s,o,l,c){c=s[o],s[o]=s[l],s[l]=c},n=function(s,o){return s=Math.abs(s),o=Math.abs(o),s>o?(o/=s,s*Math.sqrt(1+o*o)):o>0?(s/=o,o*Math.sqrt(1+s*s)):0},r=function(s,o,l,c,h,u){var f=F.EPSILON,p=0,x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0,S=u*u*30,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=F.cache.get_buffer(u<<2),z=F.cache.get_buffer(u<<2),B=U.i32,G=z.i32;if(c)for(;p<u;p++){for(m=p*h,x=0;x<u;x++)c[m+x]=0;c[m+p]=1}for(m=0;m<u;m++){if(l[m]=s[(o+1)*m],m<u-1){for(g=m+1,E=Math.abs(s[o*m+g]),p=m+2;p<u;p++)w=Math.abs(s[o*m+p]),E<w&&(E=w,g=p);B[m]=g}if(m>0){for(g=0,E=Math.abs(s[m]),p=1;p<m;p++)w=Math.abs(s[o*p+m]),E<w&&(E=w,g=p);G[m]=g}}if(u>1)for(;b<S;b++){for(m=0,E=Math.abs(s[B[0]]),p=1;p<u-1;p++)w=Math.abs(s[o*p+B[p]]),E<w&&(E=w,m=p);for(d=B[m],p=1;p<u;p++)w=Math.abs(s[o*G[p]+p]),E<w&&(E=w,m=G[p],d=p);if(M=s[o*m+d],Math.abs(M)<=f)break;for(T=(l[d]-l[m])*.5,A=Math.abs(T)+n(M,T),C=n(M,A),I=A/C,C=M/C,A=M/A*M,T<0&&(C=-C,A=-A),s[o*m+d]=0,l[m]-=A,l[d]+=A,p=0;p<m;p++)y=o*p+m,v=o*p+d,L=s[y],R=s[v],s[y]=L*I-R*C,s[v]=L*C+R*I;for(p=m+1;p<d;p++)y=o*m+p,v=o*p+d,L=s[y],R=s[v],s[y]=L*I-R*C,s[v]=L*C+R*I;for(p=d+1,y=o*m+p,v=o*d+p;p<u;p++,y++,v++)L=s[y],R=s[v],s[y]=L*I-R*C,s[v]=L*C+R*I;if(c)for(y=h*m,v=h*d,p=0;p<u;p++,y++,v++)L=c[y],R=c[v],c[y]=L*I-R*C,c[v]=L*C+R*I;for(x=0;x<2;x++){if(_=x==0?m:d,_<u-1){for(g=_+1,E=Math.abs(s[o*_+g]),p=_+2;p<u;p++)w=Math.abs(s[o*_+p]),E<w&&(E=w,g=p);B[_]=g}if(_>0){for(g=0,E=Math.abs(s[_]),p=1;p<_;p++)w=Math.abs(s[o*p+_]),E<w&&(E=w,g=p);G[_]=g}}}for(m=0;m<u-1;m++){for(g=m,p=m+1;p<u;p++)l[g]<l[p]&&(g=p);if(m!=g&&(t(l,g,m,E),c))for(p=0;p<u;p++)t(c,h*g+p,h*m+p,E)}F.cache.put_buffer(U),F.cache.put_buffer(z)},a=function(s,o,l,c,h,u,f,p){for(var x=F.EPSILON*2,m=F.FLT_MIN,g=0,d=0,_=0,y=0,v=Math.max(u,30),b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,G=0,J=0,$=0,te=4660,K=0,Z=0,re=0,Y=F.cache.get_buffer(f<<3),q=Y.f64;g<f;g++){for(_=0,R=0;_<u;_++)C=s[g*o+_],R+=C*C;if(q[g]=R,c){for(_=0;_<f;_++)c[g*h+_]=0;c[g*h+g]=1}}for(;y<v;y++){for(M=0,g=0;g<f-1;g++)for(d=g+1;d<f;d++){for(b=g*o|0,S=d*o|0,G=q[g],J=0,$=q[d],_=2,J+=s[b]*s[S],J+=s[b+1]*s[S+1];_<u;_++)J+=s[b+_]*s[S+_];if(!(Math.abs(J)<=x*Math.sqrt(G*$))){for(J*=2,U=G-$,z=n(J,U),U<0?(B=(z-U)*.5,A=Math.sqrt(B/z),T=J/(z*A*2)):(T=Math.sqrt((z+U)/(z*2)),A=J/(z*T*2)),G=0,$=0,_=2,I=T*s[b]+A*s[S],L=-A*s[b]+T*s[S],s[b]=I,s[S]=L,G+=I*I,$+=L*L,I=T*s[b+1]+A*s[S+1],L=-A*s[b+1]+T*s[S+1],s[b+1]=I,s[S+1]=L,G+=I*I,$+=L*L;_<u;_++)I=T*s[b+_]+A*s[S+_],L=-A*s[b+_]+T*s[S+_],s[b+_]=I,s[S+_]=L,G+=I*I,$+=L*L;if(q[g]=G,q[d]=$,M=1,c)for(E=g*h|0,w=d*h|0,_=2,I=T*c[E]+A*c[w],L=-A*c[E]+T*c[w],c[E]=I,c[w]=L,I=T*c[E+1]+A*c[w+1],L=-A*c[E+1]+T*c[w+1],c[E+1]=I,c[w+1]=L;_<f;_++)I=T*c[E+_]+A*c[w+_],L=-A*c[E+_]+T*c[w+_],c[E+_]=I,c[w+_]=L}}if(M==0)break}for(g=0;g<f;g++){for(_=0,R=0;_<u;_++)C=s[g*o+_],R+=C*C;q[g]=Math.sqrt(R)}for(g=0;g<f-1;g++){for(d=g,_=g+1;_<f;_++)q[d]<q[_]&&(d=_);if(g!=d&&(t(q,g,d,R),c)){for(_=0;_<u;_++)t(s,g*o+_,d*o+_,C);for(_=0;_<f;_++)t(c,g*h+_,d*h+_,C)}}for(g=0;g<f;g++)l[g]=q[g];if(!c){F.cache.put_buffer(Y);return}for(g=0;g<p;g++){for(R=g<f?q[g]:0;R<=m;){for(Z=1/u,_=0;_<u;_++)te=te*214013+2531011,K=(te>>16&32767&256)!=0?Z:-Z,s[g*o+_]=K;for(y=0;y<2;y++)for(d=0;d<g;d++){for(R=0,_=0;_<u;_++)R+=s[g*o+_]*s[d*o+_];for(re=0,_=0;_<u;_++)C=s[g*o+_]-R*s[d*o+_],s[g*o+_]=C,re+=Math.abs(C);for(re=re?1/re:0,_=0;_<u;_++)s[g*o+_]*=re}for(R=0,_=0;_<u;_++)C=s[g*o+_],R+=C*C;R=Math.sqrt(R)}for(A=1/R,_=0;_<u;_++)s[g*o+_]*=A}F.cache.put_buffer(Y)};return{lu_solve:function(s,o){var l=0,c=0,h=0,u=1,f=s.cols,p=s.data,x=o.data,m,g,d,_;for(l=0;l<f;l++){for(h=l,c=l+1;c<f;c++)Math.abs(p[c*f+l])>Math.abs(p[h*f+l])&&(h=c);if(Math.abs(p[h*f+l])<F.EPSILON)return 0;if(h!=l){for(c=l;c<f;c++)t(p,l*f+c,h*f+c,m);t(x,l,h,m),u=-u}for(d=-1/p[l*f+l],c=l+1;c<f;c++){for(g=p[c*f+l]*d,h=l+1;h<f;h++)p[c*f+h]+=g*p[l*f+h];x[c]+=g*x[l]}p[l*f+l]=-d}for(l=f-1;l>=0;l--){for(_=x[l],h=l+1;h<f;h++)_-=p[l*f+h]*x[h];x[l]=_*p[l*f+l]}return 1},cholesky_solve:function(s,o){var l=0,c=0,h=0,u=0,f=0,p=0,x=0,m=s.cols,g=s.data,d=o.data,_,y;for(l=0;l<m;l++)for(y=1,u=l*m,f=u,c=l;c<m;c++){for(_=g[f+l],h=0;h<l;h++)_-=g[h*m+l]*g[f+h];if(c==l){if(g[f+l]=_,_==0)return 0;y=1/_}else g[u+c]=_,g[f+l]=_*y;f=f+m}for(u=0,p=0;p<m;p++){for(_=d[p],x=0;x<p;x++)_-=g[u+x]*d[x];d[p]=_,u=u+m}for(u=0,p=0;p<m;p++)d[p]/=g[u+p],u=u+m;for(p=m-1;p>=0;p--){for(_=d[p],x=p+1,u=x*m;x<m;x++)_-=g[u+p]*d[x],u=u+m;d[p]=_}return 1},svd_decompose:function(s,o,l,c,h){typeof h>"u"&&(h=0);var u=0,f=0,p=0,x=s.rows,m=s.cols,g=x,d=m,_=s.type|F.C1_t;g<d&&(u=1,f=g,g=d,d=f);var y=F.cache.get_buffer(g*g<<3),v=F.cache.get_buffer(d<<3),b=F.cache.get_buffer(d*d<<3),S=new F.matrix_t(g,g,_,y.data),E=new F.matrix_t(1,d,_,v.data),w=new F.matrix_t(d,d,_,b.data);if(u==0)F.matmath.transpose(S,s);else{for(f=0;f<m*x;f++)S.data[f]=s.data[f];for(;f<d*g;f++)S.data[f]=0}if(a(S.data,g,E.data,w.data,d,g,d,g),o){for(f=0;f<d;f++)o.data[f]=E.data[f];for(;f<m;f++)o.data[f]=0}if(u==0){if(l&&h&F.SVD_U_T)for(f=g*g;--f>=0;)l.data[f]=S.data[f];else l&&F.matmath.transpose(l,S);if(c&&h&F.SVD_V_T)for(f=d*d;--f>=0;)c.data[f]=w.data[f];else c&&F.matmath.transpose(c,w)}else{if(l&&h&F.SVD_U_T)for(f=d*d;--f>=0;)l.data[f]=w.data[f];else l&&F.matmath.transpose(l,w);if(c&&h&F.SVD_V_T)for(f=g*g;--f>=0;)c.data[f]=S.data[f];else c&&F.matmath.transpose(c,S)}F.cache.put_buffer(y),F.cache.put_buffer(v),F.cache.put_buffer(b)},svd_solve:function(s,o,l){var c=0,h=0,u=0,f=0,p=0,x=s.rows,m=s.cols,g=0,d=0,_=0,y=s.type|F.C1_t,v=F.cache.get_buffer(x*x<<3),b=F.cache.get_buffer(m<<3),S=F.cache.get_buffer(m*m<<3),E=new F.matrix_t(x,x,y,v.data),w=new F.matrix_t(1,m,y,b.data),M=new F.matrix_t(m,m,y,S.data),T=l.data,A=E.data,C=w.data,I=M.data;for(this.svd_decompose(s,w,E,M,0),_=F.EPSILON*C[0]*m;c<m;c++,p+=m){for(d=0,h=0;h<m;h++)if(C[h]>_){for(u=0,g=0,f=0;u<x;u++,f+=m)g+=A[f+h]*T[u];d+=g*I[p+h]/C[h]}o.data[c]=d}F.cache.put_buffer(v),F.cache.put_buffer(b),F.cache.put_buffer(S)},svd_invert:function(s,o){var l=0,c=0,h=0,u=0,f=0,p=0,x=o.rows,m=o.cols,g=0,d=0,_=o.type|F.C1_t,y=F.cache.get_buffer(x*x<<3),v=F.cache.get_buffer(m<<3),b=F.cache.get_buffer(m*m<<3),S=new F.matrix_t(x,x,_,y.data),E=new F.matrix_t(1,m,_,v.data),w=new F.matrix_t(m,m,_,b.data),M=s.data,T=S.data,A=E.data,C=w.data;for(this.svd_decompose(o,E,S,w,0),d=F.EPSILON*A[0]*m;l<m;l++,f+=m)for(c=0,u=0;c<x;c++,p++){for(h=0,g=0;h<m;h++,u++)A[h]>d&&(g+=C[f+h]*T[u]/A[h]);M[p]=g}F.cache.put_buffer(y),F.cache.put_buffer(v),F.cache.put_buffer(b)},eigenVV:function(s,o,l){for(var c=s.cols,h=c*c,u=s.type|F.C1_t,f=F.cache.get_buffer(c*c<<3),p=F.cache.get_buffer(c<<3),x=new F.matrix_t(c,c,u,f.data),m=new F.matrix_t(1,c,u,p.data);--h>=0;)x.data[h]=s.data[h];if(r(x.data,c,m.data,o?o.data:null,c,c),l)for(;--c>=0;)l.data[c]=m.data[c];F.cache.put_buffer(f),F.cache.put_buffer(p)}}})();i.linalg=e})(F);(function(i){"use strict";var e=(function(){var r=function(m){return m*m},a=function(m,g,d,_,y){for(var v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0;v<y;++v)b+=m[v].x,S+=m[v].y,M+=g[v].x,T+=g[v].y;for(b/=y,S/=y,M/=y,T/=y,v=0;v<y;++v)I=m[v].x-b,L=m[v].y-S,E+=Math.sqrt(I*I+L*L),I=g[v].x-M,L=g[v].y-T,A+=Math.sqrt(I*I+L*L);E/=y,A/=y,w=Math.SQRT2/E,C=Math.SQRT2/A,d[0]=d[4]=w,d[2]=-b*w,d[5]=-S*w,d[1]=d[3]=d[6]=d[7]=0,d[8]=1,_[0]=_[4]=C,_[2]=-M*C,_[5]=-T*C,_[1]=_[3]=_[6]=_[7]=0,_[8]=1},s=function(m,g){for(var d=0,_=0,y=g-1|0,v=0,b=0,S=0,E=0;d<y;++d)for(v=m[d].x-m[y].x,b=m[d].y-m[y].y,_=0;_<d;++_)if(S=m[_].x-m[y].x,E=m[_].y-m[y].y,Math.abs(S*b-E*v)<=F.EPSILON*(Math.abs(v)+Math.abs(b)+Math.abs(S)+Math.abs(E)))return!0;return!1},o=new F.matrix_t(3,3,F.F32_t|F.C1_t),l=new F.matrix_t(3,3,F.F32_t|F.C1_t),c=new F.matrix_t(6,6,F.F32_t|F.C1_t),h=new F.matrix_t(6,1,F.F32_t|F.C1_t),u=(function(){function m(){}return m.prototype.run=function(g,d,_,y){var v=0,b=0,S=_.type|F.C1_t,E=_.data,w=o.data,M=l.data,T,A,C=0,I=0;a(g,d,w,M,y);for(var L=F.cache.get_buffer(2*y*6<<3),R=F.cache.get_buffer(2*y<<3),U=new F.matrix_t(6,2*y,S,L.data),z=new F.matrix_t(1,2*y,S,R.data),B=U.data,G=z.data;v<y;++v)T=g[v],A=d[v],C=w[0]*T.x+w[1]*T.y+w[2],I=w[3]*T.x+w[4]*T.y+w[5],b=v*2*6,B[b]=C,B[b+1]=I,B[b+2]=1,B[b+3]=0,B[b+4]=0,B[b+5]=0,b+=6,B[b]=0,B[b+1]=0,B[b+2]=0,B[b+3]=C,B[b+4]=I,B[b+5]=1,G[v<<1]=M[0]*A.x+M[1]*A.y+M[2],G[(v<<1)+1]=M[3]*A.x+M[4]*A.y+M[5];return F.matmath.multiply_AtA(c,U),F.matmath.multiply_AtB(h,U,z),F.linalg.lu_solve(c,h),E[0]=h.data[0],E[1]=h.data[1],E[2]=h.data[2],E[3]=h.data[3],E[4]=h.data[4],E[5]=h.data[5],E[6]=0,E[7]=0,E[8]=1,F.matmath.invert_3x3(l,l),F.matmath.multiply_3x3(_,l,_),F.matmath.multiply_3x3(_,_,o),F.cache.put_buffer(L),F.cache.put_buffer(R),1},m.prototype.error=function(g,d,_,y,v){for(var b=0,S,E,w=_.data;b<v;++b)S=g[b],E=d[b],y[b]=r(E.x-w[0]*S.x-w[1]*S.y-w[2])+r(E.y-w[3]*S.x-w[4]*S.y-w[5])},m.prototype.check_subset=function(g,d,_){return!0},m})(),f=new F.matrix_t(9,9,F.F32_t|F.C1_t),p=new F.matrix_t(9,9,F.F32_t|F.C1_t),x=(function(){function m(){}return m.prototype.run=function(g,d,_,y){for(var v=0,b=0,S=_.data,E=o.data,w=l.data,M=f.data,T=p.data,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,G=0,J=0,$=0,te=0;v<y;++v)z+=d[v].x,B+=d[v].y,$+=g[v].x,te+=g[v].y;for(z/=y,B/=y,$/=y,te/=y,v=0;v<y;++v)R+=Math.abs(d[v].x-z),U+=Math.abs(d[v].y-B),G+=Math.abs(g[v].x-$),J+=Math.abs(g[v].y-te);if(Math.abs(R)<F.EPSILON||Math.abs(U)<F.EPSILON||Math.abs(G)<F.EPSILON||Math.abs(J)<F.EPSILON)return 0;for(R=y/R,U=y/U,G=y/G,J=y/J,E[0]=G,E[1]=0,E[2]=-$*G,E[3]=0,E[4]=J,E[5]=-te*J,E[6]=0,E[7]=0,E[8]=1,w[0]=1/R,w[1]=0,w[2]=z,w[3]=0,w[4]=1/U,w[5]=B,w[6]=0,w[7]=0,w[8]=1,v=81;--v>=0;)M[v]=0;for(v=0;v<y;++v)A=(d[v].x-z)*R,C=(d[v].y-B)*U,I=(g[v].x-$)*G,L=(g[v].y-te)*J,M[0]+=I*I,M[1]+=I*L,M[2]+=I,M[6]+=I*-A*I,M[7]+=I*-A*L,M[8]+=I*-A,M[10]+=L*L,M[11]+=L,M[15]+=L*-A*I,M[16]+=L*-A*L,M[17]+=L*-A,M[20]+=1,M[24]+=-A*I,M[25]+=-A*L,M[26]+=-A,M[30]+=I*I,M[31]+=I*L,M[32]+=I,M[33]+=I*-C*I,M[34]+=I*-C*L,M[35]+=I*-C,M[40]+=L*L,M[41]+=L,M[42]+=L*-C*I,M[43]+=L*-C*L,M[44]+=L*-C,M[50]+=1,M[51]+=-C*I,M[52]+=-C*L,M[53]+=-C,M[60]+=-A*I*-A*I+-C*I*-C*I,M[61]+=-A*I*-A*L+-C*I*-C*L,M[62]+=-A*I*-A+-C*I*-C,M[70]+=-A*L*-A*L+-C*L*-C*L,M[71]+=-A*L*-A+-C*L*-C,M[80]+=-A*-A+-C*-C;for(v=0;v<9;++v)for(b=0;b<v;++b)M[v*9+b]=M[b*9+v];return F.linalg.eigenVV(f,p),S[0]=T[72],S[1]=T[73],S[2]=T[74],S[3]=T[75],S[4]=T[76],S[5]=T[77],S[6]=T[78],S[7]=T[79],S[8]=T[80],F.matmath.multiply_3x3(_,l,_),F.matmath.multiply_3x3(_,_,o),A=1/S[8],S[0]*=A,S[1]*=A,S[2]*=A,S[3]*=A,S[4]*=A,S[5]*=A,S[6]*=A,S[7]*=A,S[8]=1,1},m.prototype.error=function(g,d,_,y,v){for(var b=0,S,E,w=0,M=0,T=0,A=_.data;b<v;++b)S=g[b],E=d[b],w=1/(A[6]*S.x+A[7]*S.y+1),M=(A[0]*S.x+A[1]*S.y+A[2])*w-E.x,T=(A[3]*S.x+A[4]*S.y+A[5])*w-E.y,y[b]=M*M+T*T},m.prototype.check_subset=function(g,d,_){if(_==4){var y=0,v=g[0],b=g[1],S=g[2],E=g[3],w=d[0],M=d[1],T=d[2],A=d[3],C=v.x,I=v.y,L=1,R=b.x,U=b.y,z=1,B=S.x,G=S.y,J=1,$=w.x,te=w.y,K=1,Z=M.x,re=M.y,Y=1,q=T.x,le=T.y,se=1,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,G,J),_e=F.matmath.determinant_3x3($,te,K,Z,re,Y,q,le,se);if(he*_e<0&&y++,C=b.x,I=b.y,R=S.x,U=S.y,B=E.x,G=E.y,$=M.x,te=M.y,Z=T.x,re=T.y,q=A.x,le=A.y,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,G,J),_e=F.matmath.determinant_3x3($,te,K,Z,re,Y,q,le,se),he*_e<0&&y++,C=v.x,I=v.y,R=S.x,U=S.y,B=E.x,G=E.y,$=w.x,te=w.y,Z=T.x,re=T.y,q=A.x,le=A.y,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,G,J),_e=F.matmath.determinant_3x3($,te,K,Z,re,Y,q,le,se),he*_e<0&&y++,C=v.x,I=v.y,R=b.x,U=b.y,B=E.x,G=E.y,$=w.x,te=w.y,Z=M.x,re=M.y,q=A.x,le=A.y,he=F.matmath.determinant_3x3(C,I,L,R,U,z,B,G,J),_e=F.matmath.determinant_3x3($,te,K,Z,re,Y,q,le,se),he*_e<0&&y++,y!=0&&y!=4)return!1}return!0},m})();return{affine2d:u,homography2d:x}})(),t=(function(){function r(a,s,o,l){typeof a>"u"&&(a=0),typeof s>"u"&&(s=.5),typeof o>"u"&&(o=.5),typeof l>"u"&&(l=.99),this.size=a,this.thresh=s,this.eps=o,this.prob=l}return r.prototype.update_iters=function(a,s){var o=Math.log(1-this.prob),l=Math.log(1-Math.pow(1-a,this.size));return(l>=0||-o>=s*-l?s:Math.round(o/l))|0},r})(),n=(function(){var r=function(s,o,l,c,h,u,f){for(var p=1e3,x=[],m=0,g=0,d=0,_=0,y=!1;d<p;++d){for(m=0;m<c&&d<p;){for(y=!1,_=0;!y;)for(y=!0,_=x[m]=Math.floor(Math.random()*h)|0,g=0;g<m;++g)if(_==x[g]){y=!1;break}if(u[m]=o[_],f[m]=l[_],!s.check_subset(u,f,m+1)){d++;continue}++m}break}return m==c&&d<p},a=function(s,o,l,c,h,u,f,p){var x=0,m=0,g=0,d=u*u;for(s.error(l,c,o,f,h);m<h;++m)g=f[m]<=d,p[m]=g,x+=g;return x};return{ransac:function(s,o,l,c,h,u,f,p){if(typeof p>"u"&&(p=1e3),h<s.size)return!1;var x=s.size,m=p,g=0,d=!1,_=[],y=[],v=!1,b=u.cols,S=u.rows,E=u.type|F.C1_t,w=F.cache.get_buffer(b*S<<3),M=F.cache.get_buffer(h),T=F.cache.get_buffer(h<<2),A=new F.matrix_t(b,S,E,w.data),C=new F.matrix_t(h,1,F.U8C1_t,M.data),I=-1,L=0,R=0,U=T.f32;if(h==x){if(o.run(l,c,A,h)<=0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;if(A.copy_to(u),f)for(;--h>=0;)f.data[h]=1;return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!0}for(;g<m;++g){if(v=r(o,l,c,x,h,_,y),!v){if(g==0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;break}R=o.run(_,y,A,x),!(R<=0)&&(L=a(o,A,l,c,h,s.thresh,U,C.data),L>Math.max(I,x-1)&&(A.copy_to(u),I=L,f&&C.copy_to(f),m=s.update_iters((h-L)/h,m),d=!0))}return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),d},lmeds:function(s,o,l,c,h,u,f,p){if(typeof p>"u"&&(p=1e3),h<s.size)return!1;var x=s.size,m=p,g=0,d=!1,_=[],y=[],v=!1,b=u.cols,S=u.rows,E=u.type|F.C1_t,w=F.cache.get_buffer(b*S<<3),M=F.cache.get_buffer(h),T=F.cache.get_buffer(h<<2),A=new F.matrix_t(b,S,E,w.data),C=new F.matrix_t(h,1,F.U8_t|F.C1_t,M.data),I=0,L=0,R=T.f32,U=1e9,z=0,B=0;if(s.eps=.45,m=s.update_iters(s.eps,m),h==x){if(o.run(l,c,A,h)<=0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;if(A.copy_to(u),f)for(;--h>=0;)f.data[h]=1;return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!0}for(;g<m;++g){if(v=r(o,l,c,x,h,_,y),!v){if(g==0)return F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),!1;break}L=o.run(_,y,A,x),!(L<=0)&&(o.error(l,c,A,R,h),B=F.math.median(R,0,h-1),B<U&&(U=B,A.copy_to(u),d=!0))}return d&&(z=2.5*1.4826*(1+5/(h-x))*Math.sqrt(U),z=Math.max(z,.001),I=a(o,u,l,c,h,z,R,C.data),f&&C.copy_to(f),d=I>=x),F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T),d}}})();i.ransac_params_t=t,i.motion_model=e,i.motion_estimator=n})(F);(function(i){"use strict";var e=(function(){var t=function(s,o,l,c){for(var h=0,u=s.channel,f=s.cols,p=s.rows,x=s.data,m=o.data,g=f/l,d=p/c,_=g*d*65536|0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,G=F.cache.get_buffer(l*u<<2),J=F.cache.get_buffer(l*u<<2),$=F.cache.get_buffer(f*2*3<<2),te=G.i32,K=J.i32,Z=$.i32;y<l;y++){for(A=y*g,C=A+g,E=A+1-1e-6|0,w=C|0,E=Math.min(E,f-1),w=Math.min(w,f-1),E>A&&(Z[T++]=y*u|0,Z[T++]=(E-1)*u|0,Z[T++]=(E-A)*256|0,h++),b=E;b<w;b++)h++,Z[T++]=y*u|0,Z[T++]=b*u|0,Z[T++]=256;C-w>.001&&(h++,Z[T++]=y*u|0,Z[T++]=w*u|0,Z[T++]=(C-w)*256|0)}for(y=0;y<l*u;y++)te[y]=K[y]=0;for(v=0,S=0;S<p;S++){for(I=f*S,T=0;T<h;T++)for(R=Z[T*3],E=Z[T*3+1],U=Z[T*3+2],M=0;M<u;M++)te[R+M]+=x[I+E+M]*U;if((v+1)*d<=S+1||S==p-1){if(z=Math.max(S+1-(v+1)*d,0)*256|0,B=256-z,L=l*v,z<=0)for(y=0;y<l*u;y++)m[L+y]=Math.min(Math.max((K[y]+te[y]*256)/_,0),255),K[y]=te[y]=0;else for(y=0;y<l*u;y++)m[L+y]=Math.min(Math.max((K[y]+te[y]*B)/_,0),255),K[y]=te[y]*z,te[y]=0;v++}else for(y=0;y<l*u;y++)K[y]+=te[y]*256,te[y]=0}F.cache.put_buffer(J),F.cache.put_buffer(G),F.cache.put_buffer($)},n=function(s,o,l,c){for(var h=0,u=s.channel,f=s.cols,p=s.rows,x=s.data,m=o.data,g=f/l,d=p/c,_=1/(g*d),y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=0,U=0,z=0,B=0,G=F.cache.get_buffer(l*u<<2),J=F.cache.get_buffer(l*u<<2),$=F.cache.get_buffer(f*2*3<<2),te=G.f32,K=J.f32,Z=$.f32;y<l;y++){for(A=y*g,C=A+g,E=A+1-1e-6|0,w=C|0,E=Math.min(E,f-1),w=Math.min(w,f-1),E>A&&(h++,Z[T++]=(E-1)*u|0,Z[T++]=y*u|0,Z[T++]=(E-A)*_),b=E;b<w;b++)h++,Z[T++]=b*u|0,Z[T++]=y*u|0,Z[T++]=_;C-w>.001&&(h++,Z[T++]=w*u|0,Z[T++]=y*u|0,Z[T++]=(C-w)*_)}for(y=0;y<l*u;y++)te[y]=K[y]=0;for(v=0,S=0;S<p;S++){for(I=f*S,T=0;T<h;T++)for(E=Z[T*3]|0,R=Z[T*3+1]|0,U=Z[T*3+2],M=0;M<u;M++)te[R+M]+=x[I+E+M]*U;if((v+1)*d<=S+1||S==p-1){if(z=Math.max(S+1-(v+1)*d,0),B=1-z,L=l*v,Math.abs(z)<.001)for(y=0;y<l*u;y++)m[L+y]=K[y]+te[y],K[y]=te[y]=0;else for(y=0;y<l*u;y++)m[L+y]=K[y]+te[y]*B,K[y]=te[y]*z,te[y]=0;v++}else for(y=0;y<l*u;y++)K[y]+=te[y],te[y]=0}F.cache.put_buffer(J),F.cache.put_buffer(G),F.cache.put_buffer($)},r=function(s,o,l,c,h,u,f,p){for(var x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=u[0],w=0,M=c<<1,T=c*3,A=c<<2;x<h;++x){for(y=o[d],m=0;m<p;++m)s[m]=y;for(m=0;m<=c-2;m+=2)s[m+p]=o[d+m],s[m+p+1]=o[d+m+1];for(;m<c;++m)s[m+p]=o[d+m];for(y=o[d+c-1],m=c;m<p+c;++m)s[m+p]=y;for(m=0;m<=c-4;m+=4){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,g=1;g<f;++g)w=u[g],y+=s[g+m]*w,v+=s[g+m+1]*w,b+=s[g+m+2]*w,S+=s[g+m+3]*w;l[_+m]=Math.min(y>>8,255),l[_+m+1]=Math.min(v>>8,255),l[_+m+2]=Math.min(b>>8,255),l[_+m+3]=Math.min(S>>8,255)}for(;m<c;++m){for(y=s[m]*E,g=1;g<f;++g)y+=s[g+m]*u[g];l[_+m]=Math.min(y>>8,255)}d+=c,_+=c}for(x=0;x<c;++x){for(y=l[x],m=0;m<p;++m)s[m]=y;for(g=x,m=0;m<=h-2;m+=2,g+=M)s[m+p]=l[g],s[m+p+1]=l[g+c];for(;m<h;++m,g+=c)s[m+p]=l[g];for(y=l[(h-1)*c+x],m=h;m<p+h;++m)s[m+p]=y;for(_=x,m=0;m<=h-4;m+=4,_+=A){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,g=1;g<f;++g)w=u[g],y+=s[g+m]*w,v+=s[g+m+1]*w,b+=s[g+m+2]*w,S+=s[g+m+3]*w;l[_]=Math.min(y>>8,255),l[_+c]=Math.min(v>>8,255),l[_+M]=Math.min(b>>8,255),l[_+T]=Math.min(S>>8,255)}for(;m<h;++m,_+=c){for(y=s[m]*E,g=1;g<f;++g)y+=s[g+m]*u[g];l[_]=Math.min(y>>8,255)}}},a=function(s,o,l,c,h,u,f,p){for(var x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=u[0],w=0,M=c<<1,T=c*3,A=c<<2;x<h;++x){for(y=o[d],m=0;m<p;++m)s[m]=y;for(m=0;m<=c-2;m+=2)s[m+p]=o[d+m],s[m+p+1]=o[d+m+1];for(;m<c;++m)s[m+p]=o[d+m];for(y=o[d+c-1],m=c;m<p+c;++m)s[m+p]=y;for(m=0;m<=c-4;m+=4){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,g=1;g<f;++g)w=u[g],y+=s[g+m]*w,v+=s[g+m+1]*w,b+=s[g+m+2]*w,S+=s[g+m+3]*w;l[_+m]=y,l[_+m+1]=v,l[_+m+2]=b,l[_+m+3]=S}for(;m<c;++m){for(y=s[m]*E,g=1;g<f;++g)y+=s[g+m]*u[g];l[_+m]=y}d+=c,_+=c}for(x=0;x<c;++x){for(y=l[x],m=0;m<p;++m)s[m]=y;for(g=x,m=0;m<=h-2;m+=2,g+=M)s[m+p]=l[g],s[m+p+1]=l[g+c];for(;m<h;++m,g+=c)s[m+p]=l[g];for(y=l[(h-1)*c+x],m=h;m<p+h;++m)s[m+p]=y;for(_=x,m=0;m<=h-4;m+=4,_+=A){for(y=s[m]*E,v=s[m+1]*E,b=s[m+2]*E,S=s[m+3]*E,g=1;g<f;++g)w=u[g],y+=s[g+m]*w,v+=s[g+m+1]*w,b+=s[g+m+2]*w,S+=s[g+m+3]*w;l[_]=y,l[_+c]=v,l[_+M]=b,l[_+T]=S}for(;m<h;++m,_+=c){for(y=s[m]*E,g=1;g<f;++g)y+=s[g+m]*u[g];l[_]=y}}};return{grayscale:function(s,o,l,c,h){typeof h>"u"&&(h=F.COLOR_RGBA2GRAY);var u=0,f=0,p=0,x=0,m=0,g=0,d=4899,_=9617,y=1868,v=4;(h==F.COLOR_BGRA2GRAY||h==F.COLOR_BGR2GRAY)&&(d=1868,y=4899),(h==F.COLOR_RGB2GRAY||h==F.COLOR_BGR2GRAY)&&(v=3);var b=v<<1,S=v*3|0;c.resize(o,l,1);var E=c.data;for(f=0;f<l;++f,x+=o,p+=o*v){for(u=0,m=p,g=x;u<=o-4;u+=4,m+=v<<2,g+=4)E[g]=s[m]*d+s[m+1]*_+s[m+2]*y+8192>>14,E[g+1]=s[m+v]*d+s[m+v+1]*_+s[m+v+2]*y+8192>>14,E[g+2]=s[m+b]*d+s[m+b+1]*_+s[m+b+2]*y+8192>>14,E[g+3]=s[m+S]*d+s[m+S+1]*_+s[m+S+2]*y+8192>>14;for(;u<o;++u,++g,m+=v)E[g]=s[m]*d+s[m+1]*_+s[m+2]*y+8192>>14}},resample:function(s,o,l,c){var h=s.rows,u=s.cols;h>c&&u>l&&(o.resize(l,c,s.channel),s.type&F.U8_t&&o.type&F.U8_t&&h*u/(c*l)<256?t(s,o,l,c):n(s,o,l,c))},box_blur_gray:function(s,o,l,c){typeof c>"u"&&(c=0);var h=s.cols,u=s.rows,f=u<<1,p=h<<1,x=0,m=0,g=0,d=0,_=(l<<1)+1|0,y=l+1|0,v=y+1|0,b=c&F.BOX_BLUR_NOSCALE?1:1/(_*_),S=F.cache.get_buffer(h*u<<2),E=0,w=0,M=0,T=0,A=0,C=S.i32,I=s.data,L=0;for(o.resize(h,u,s.channel),g=0;g<u;++g){for(w=g,E=y*I[M],x=M+1|0,d=M+l|0;x<=d;++x)E+=I[x];for(T=M+y|0,A=M,L=I[A],m=0;m<l;++m,w+=u)C[w]=E,E+=I[T]-L,T++;for(;m<h-v;m+=2,w+=f)C[w]=E,E+=I[T]-I[A],C[w+u]=E,E+=I[T+1]-I[A+1],T+=2,A+=2;for(;m<h-y;++m,w+=u)C[w]=E,E+=I[T]-I[A],T++,A++;for(L=I[T-1];m<h;++m,w+=u)C[w]=E,E+=L-I[A],A++;M+=h}if(M=0,I=o.data,b==1)for(g=0;g<h;++g){for(w=g,E=y*C[M],x=M+1|0,d=M+l|0;x<=d;++x)E+=C[x];for(T=M+y,A=M,L=C[A],m=0;m<l;++m,w+=h)I[w]=E,E+=C[T]-L,T++;for(;m<u-v;m+=2,w+=p)I[w]=E,E+=C[T]-C[A],I[w+h]=E,E+=C[T+1]-C[A+1],T+=2,A+=2;for(;m<u-y;++m,w+=h)I[w]=E,E+=C[T]-C[A],T++,A++;for(L=C[T-1];m<u;++m,w+=h)I[w]=E,E+=L-C[A],A++;M+=u}else for(g=0;g<h;++g){for(w=g,E=y*C[M],x=M+1|0,d=M+l|0;x<=d;++x)E+=C[x];for(T=M+y,A=M,L=C[A],m=0;m<l;++m,w+=h)I[w]=E*b,E+=C[T]-L,T++;for(;m<u-v;m+=2,w+=p)I[w]=E*b,E+=C[T]-C[A],I[w+h]=E*b,E+=C[T+1]-C[A+1],T+=2,A+=2;for(;m<u-y;++m,w+=h)I[w]=E*b,E+=C[T]-C[A],T++,A++;for(L=C[T-1];m<u;++m,w+=h)I[w]=E*b,E+=L-C[A],A++;M+=u}F.cache.put_buffer(S)},gaussian_blur:function(s,o,l,c){typeof c>"u"&&(c=0),typeof l>"u"&&(l=0),l=l==0?Math.max(1,4*c+1-1e-8)*2+1|0:l;var h=l>>1,u=s.cols,f=s.rows,p=s.type,x=p&F.U8_t;o.resize(u,f,s.channel);var m=s.data,g=o.data,d,_,y=l+Math.max(f,u)|0,v=F.cache.get_buffer(y<<2),b=F.cache.get_buffer(l<<2);x?(d=v.i32,_=b.i32):p&F.S32_t?(d=v.i32,_=b.f32):(d=v.f32,_=b.f32),F.math.get_gaussian_kernel(l,c,_,p),x?r(d,m,g,u,f,_,l,h):a(d,m,g,u,f,_,l,h),F.cache.put_buffer(v),F.cache.put_buffer(b)},pyrdown:function(s,o,l,c){typeof l>"u"&&(l=0),typeof c>"u"&&(c=0);var h=s.cols,u=s.rows,f=h>>1,p=u>>1,x=f-(l<<1),m=p-(c<<1),g=0,d=0,_=l+c*h,y=0,v=0,b=0;o.resize(f,p,s.channel);var S=s.data,E=o.data;for(d=0;d<m;++d){for(y=_,b=v,g=0;g<=x-2;g+=2,b+=2,y+=4)E[b]=S[y]+S[y+1]+S[y+h]+S[y+h+1]+2>>2,E[b+1]=S[y+2]+S[y+3]+S[y+h+2]+S[y+h+3]+2>>2;for(;g<x;++g,++b,y+=2)E[b]=S[y]+S[y+1]+S[y+h]+S[y+h+1]+2>>2;_+=h<<1,v+=f}},scharr_derivatives:function(s,o){var l=s.cols,c=s.rows,h=l<<1,u=0,f=0,p=0,x,m,g,d,_,y,v=0,b=0,S=0,E=0,w,M;o.resize(l,c,2);var T=s.data,A=o.data,C=F.cache.get_buffer(l+2<<2),I=F.cache.get_buffer(l+2<<2);for(s.type&F.U8_t||s.type&F.S32_t?(w=C.i32,M=I.i32):(w=C.f32,M=I.f32);f<c;++f,b+=l){for(v=(f>0?f-1:1)*l|0,S=(f<c-1?f+1:c-2)*l|0,E=f*h|0,u=0,p=1;u<=l-2;u+=2,p+=2)x=T[v+u],m=T[S+u],w[p]=(x+m)*3+T[b+u]*10,M[p]=m-x,x=T[v+u+1],m=T[S+u+1],w[p+1]=(x+m)*3+T[b+u+1]*10,M[p+1]=m-x;for(;u<l;++u,++p)x=T[v+u],m=T[S+u],w[p]=(x+m)*3+T[b+u]*10,M[p]=m-x;for(u=l+1|0,w[0]=w[1],w[u]=w[l],M[0]=M[1],M[u]=M[l],u=0;u<=l-4;u+=4)x=M[u+2],m=M[u+1],g=M[u+3],d=M[u+4],_=w[u+2],y=w[u+3],A[E++]=_-w[u],A[E++]=(x+M[u])*3+m*10,A[E++]=y-w[u+1],A[E++]=(g+m)*3+x*10,A[E++]=w[u+4]-_,A[E++]=(d+x)*3+g*10,A[E++]=w[u+5]-y,A[E++]=(M[u+5]+g)*3+d*10;for(;u<l;++u)A[E++]=w[u+2]-w[u],A[E++]=(M[u+2]+M[u])*3+M[u+1]*10}F.cache.put_buffer(C),F.cache.put_buffer(I)},sobel_derivatives:function(s,o){var l=s.cols,c=s.rows,h=l<<1,u=0,f=0,p=0,x,m,g,d,_,y,v=0,b=0,S=0,E=0,w,M;o.resize(l,c,2);var T=s.data,A=o.data,C=F.cache.get_buffer(l+2<<2),I=F.cache.get_buffer(l+2<<2);for(s.type&F.U8_t||s.type&F.S32_t?(w=C.i32,M=I.i32):(w=C.f32,M=I.f32);f<c;++f,b+=l){for(v=(f>0?f-1:1)*l|0,S=(f<c-1?f+1:c-2)*l|0,E=f*h|0,u=0,p=1;u<=l-2;u+=2,p+=2)x=T[v+u],m=T[S+u],w[p]=x+m+T[b+u]*2,M[p]=m-x,x=T[v+u+1],m=T[S+u+1],w[p+1]=x+m+T[b+u+1]*2,M[p+1]=m-x;for(;u<l;++u,++p)x=T[v+u],m=T[S+u],w[p]=x+m+T[b+u]*2,M[p]=m-x;for(u=l+1|0,w[0]=w[1],w[u]=w[l],M[0]=M[1],M[u]=M[l],u=0;u<=l-4;u+=4)x=M[u+2],m=M[u+1],g=M[u+3],d=M[u+4],_=w[u+2],y=w[u+3],A[E++]=_-w[u],A[E++]=x+M[u]+m*2,A[E++]=y-w[u+1],A[E++]=g+m+x*2,A[E++]=w[u+4]-_,A[E++]=d+x+g*2,A[E++]=w[u+5]-y,A[E++]=M[u+5]+g+d*2;for(;u<l;++u)A[E++]=w[u+2]-w[u],A[E++]=M[u+2]+M[u]+M[u+1]*2}F.cache.put_buffer(C),F.cache.put_buffer(I)},compute_integral_image:function(s,o,l,c){var h=s.cols|0,u=s.rows|0,f=s.data,p=h+1|0,x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0;if(o&&l){for(;_<p;++_)o[_]=0,l[_]=0;for(g=p+1|0,d=1,_=0,b=0;_<u;++_,++g,++d){for(x=m=0,y=0;y<=h-2;y+=2,b+=2,g+=2,d+=2)v=f[b],x+=v,m+=v*v,o[g]=o[d]+x,l[g]=l[d]+m,v=f[b+1],x+=v,m+=v*v,o[g+1]=o[d+1]+x,l[g+1]=l[d+1]+m;for(;y<h;++y,++b,++g,++d)v=f[b],x+=v,m+=v*v,o[g]=o[d]+x,l[g]=l[d]+m}}else if(o){for(;_<p;++_)o[_]=0;for(g=p+1|0,d=1,_=0,b=0;_<u;++_,++g,++d){for(x=0,y=0;y<=h-2;y+=2,b+=2,g+=2,d+=2)x+=f[b],o[g]=o[d]+x,x+=f[b+1],o[g+1]=o[d+1]+x;for(;y<h;++y,++b,++g,++d)x+=f[b],o[g]=o[d]+x}}else if(l){for(;_<p;++_)l[_]=0;for(g=p+1|0,d=1,_=0,b=0;_<u;++_,++g,++d){for(m=0,y=0;y<=h-2;y+=2,b+=2,g+=2,d+=2)v=f[b],m+=v*v,l[g]=l[d]+m,v=f[b+1],m+=v*v,l[g+1]=l[d+1]+m;for(;y<h;++y,++b,++g,++d)v=f[b],m+=v*v,l[g]=l[d]+m}}if(c){for(_=0;_<p;++_)c[_]=0;for(g=p+1|0,d=0,_=0,b=0;_<u;++_,++g,++d){for(y=0;y<=h-2;y+=2,b+=2,g+=2,d+=2)c[g]=f[b]+c[d],c[g+1]=f[b+1]+c[d+1];for(;y<h;++y,++b,++g,++d)c[g]=f[b]+c[d]}for(g=p+h|0,d=h,_=0;_<u;++_,g+=p,d+=p)c[g]+=c[d];for(y=h-1;y>0;--y)for(g=y+u*p,d=g-p,_=u;_>0;--_,g-=p,d-=p)c[g]+=c[d]+c[d+1]}},equalize_histogram:function(s,o){var l=s.cols,c=s.rows,h=s.data;o.resize(l,c,s.channel);var u=o.data,f=l*c,p=0,x=0,m,g,d=F.cache.get_buffer(1024);for(m=d.i32;p<256;++p)m[p]=0;for(p=0;p<f;++p)++m[h[p]];for(x=m[0],p=1;p<256;++p)x=m[p]+=x;for(g=255/f,p=0;p<f;++p)u[p]=m[h[p]]*g+.5|0;F.cache.put_buffer(d)},canny:function(s,o,l,c){var h=s.cols,u=s.rows,f=s.data;o.resize(h,u,s.channel);var p=o.data,x=0,m=0,g=0,d=h<<1,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=F.cache.get_buffer(u*d<<2),A=F.cache.get_buffer(3*(h+2)<<2),C=F.cache.get_buffer((u+2)*(h+2)<<2),I=F.cache.get_buffer(u*h<<2),L=A.i32,R=C.i32,U=I.i32,z=T.i32,B=new F.matrix_t(h,u,F.S32C2_t,T.data),G=1,J=h+2+1|0,$=2*(h+2)+1|0,te=h+2|0,K=te+1|0,Z=0;for(this.sobel_derivatives(s,B),l>c&&(x=l,l=c,c=x),x=3*(h+2)|0;--x>=0;)L[x]=0;for(x=(u+2)*(h+2)|0;--x>=0;)R[x]=0;for(;m<h;++m,g+=2)b=z[g],S=z[g+1],L[J+m]=(b^b>>31)-(b>>31)+((S^S>>31)-(S>>31));for(x=1;x<=u;++x,g+=d){if(x==u)for(m=$+h;--m>=$;)L[m]=0;else for(m=0;m<h;m++)b=z[g+(m<<1)],S=z[g+(m<<1)+1],L[$+m]=(b^b>>31)-(b>>31)+((S^S>>31)-(S>>31));for(_=g-d|0,R[K-1]=0,y=0,m=0;m<h;++m,_+=2){if(v=L[J+m],v>l){if(b=z[_],S=z[_+1],E=b^S,b=(b^b>>31)-(b>>31)|0,S=(S^S>>31)-(S>>31)|0,w=b*13573,M=w+(b+b<<15),S<<=15,S<w){if(v>L[J+m-1]&&v>=L[J+m+1]){v>c&&!y&&R[K+m-te]!=2?(R[K+m]=2,y=1,U[Z++]=K+m):R[K+m]=1;continue}}else if(S>M){if(v>L[G+m]&&v>=L[$+m]){v>c&&!y&&R[K+m-te]!=2?(R[K+m]=2,y=1,U[Z++]=K+m):R[K+m]=1;continue}}else if(E=E<0?-1:1,v>L[G+m-E]&&v>L[$+m+E]){v>c&&!y&&R[K+m-te]!=2?(R[K+m]=2,y=1,U[Z++]=K+m):R[K+m]=1;continue}}R[K+m]=0,y=0}R[K+h]=0,K+=te,m=G,G=J,J=$,$=m}for(m=K-te-1,x=0;x<te;++x,++m)R[m]=0;for(;Z>0;)K=U[--Z],K-=te+1,R[K]==1&&(R[K]=2,U[Z++]=K),K+=1,R[K]==1&&(R[K]=2,U[Z++]=K),K+=1,R[K]==1&&(R[K]=2,U[Z++]=K),K+=te,R[K]==1&&(R[K]=2,U[Z++]=K),K-=2,R[K]==1&&(R[K]=2,U[Z++]=K),K+=te,R[K]==1&&(R[K]=2,U[Z++]=K),K+=1,R[K]==1&&(R[K]=2,U[Z++]=K),K+=1,R[K]==1&&(R[K]=2,U[Z++]=K);for(K=te+1,G=0,x=0;x<u;++x,K+=te)for(m=0;m<h;++m)p[G++]=(R[K+m]==2)*255;F.cache.put_buffer(T),F.cache.put_buffer(A),F.cache.put_buffer(C),F.cache.put_buffer(I)},warp_perspective:function(s,o,l,c){typeof c>"u"&&(c=0);for(var h=s.cols|0,u=s.rows|0,f=o.cols|0,p=o.rows|0,x=s.data,m=o.data,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=0,L=0,R=l.data,U=R[0],z=R[1],B=R[2],G=R[3],J=R[4],$=R[5],te=R[6],K=R[7],Z=R[8],re=0;d<p;++d)for(E=z*d+B,w=J*d+$,M=K*d+Z,g=0;g<f;++g,++re,E+=U,w+=G,M+=te)T=1/M,b=E*T,S=w*T,y=b|0,v=S|0,b>0&&S>0&&y<h-1&&v<u-1?(A=Math.max(b-y,0),C=Math.max(S-v,0),_=h*v+y|0,I=x[_]+A*(x[_+1]-x[_]),L=x[_+h]+A*(x[_+h+1]-x[_+h]),m[re]=I+C*(L-I)):m[re]=c},warp_affine:function(s,o,l,c){typeof c>"u"&&(c=0);for(var h=s.cols,u=s.rows,f=o.cols,p=o.rows,x=s.data,m=o.data,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=l.data,C=A[0],I=A[1],L=A[2],R=A[3],U=A[4],z=A[5],B=0;d<p;++d)for(b=I*d+L,S=U*d+z,g=0;g<f;++g,++B,b+=C,S+=R)y=b|0,v=S|0,y>=0&&v>=0&&y<h-1&&v<u-1?(E=b-y,w=S-v,_=h*v+y,M=x[_]+E*(x[_+1]-x[_]),T=x[_+h]+E*(x[_+h+1]-x[_+h]),m[B]=M+w*(T-M)):m[B]=c},skindetector:function(s,o){for(var l,c,h,u,f=s.width*s.height;f--;)u=f*4,l=s.data[u],c=s.data[u+1],h=s.data[u+2],l>95&&c>40&&h>20&&l>c&&l>h&&l-Math.min(c,h)>15&&Math.abs(l-c)>15?o[f]=255:o[f]=0}}})();i.imgproc=e})(F);(function(i){"use strict";var e=(function(){var t=new Int32Array([0,3,1,3,2,2,3,1,3,0,3,-1,2,-2,1,-3,0,-3,-1,-3,-2,-2,-3,-1,-3,0,-3,1,-2,2,-1,3]),n=new Uint8Array(512),r=new Int32Array(25),a=new Int32Array(25),s=function(c,h,u){for(var f=0,p=t;f<u;++f)c[f]=p[f<<1]+p[(f<<1)+1]*h;for(;f<25;++f)c[f]=c[f-u]},o=function(c,h,u,f,p){for(var x=25,m=0,g=c[h],d=p,_=0,y=0,v=0;m<x;++m)f[m]=g-c[h+u[m]];for(m=0;m<16;m+=2)_=Math.min(f[m+1],f[m+2]),_=Math.min(_,f[m+3]),!(_<=d)&&(_=Math.min(_,f[m+4]),_=Math.min(_,f[m+5]),_=Math.min(_,f[m+6]),_=Math.min(_,f[m+7]),_=Math.min(_,f[m+8]),d=Math.max(d,Math.min(_,f[m])),d=Math.max(d,Math.min(_,f[m+9])));for(y=-d,m=0;m<16;m+=2)v=Math.max(f[m+1],f[m+2]),v=Math.max(v,f[m+3]),v=Math.max(v,f[m+4]),v=Math.max(v,f[m+5]),!(v>=y)&&(v=Math.max(v,f[m+6]),v=Math.max(v,f[m+7]),v=Math.max(v,f[m+8]),y=Math.min(y,Math.max(v,f[m])),y=Math.min(y,Math.max(v,f[m+9])));return-y-1},l=20;return{set_threshold:function(c){l=Math.min(Math.max(c,0),255);for(var h=-255;h<=255;++h)n[h+255]=h<-l?1:h>l?2:0;return l},detect:function(c,h,u){typeof u>"u"&&(u=3);var f=8,p=25,x=c.data,m=c.cols,g=c.rows,d=0,_=0,y=0,v=0,b=0,S=0,E=F.cache.get_buffer(3*m),w=F.cache.get_buffer((m+1)*3<<2),M=E.u8,T=w.i32,A=r,C=a,I=Math.max(3,u),L=Math.min(g-2,g-u),R=Math.max(3,u),U=Math.min(m-3,m-u),z=0,B=0,G,J=o,$=n,te=l,K=0,Z=0,re=0,Y=0,q=0,le=0,se=0,he=0,_e=0,Ze=0,O=0,Oe=0;s(A,m,16);var Ne=A[0],Ae=A[1],ye=A[2],qe=A[3],be=A[4],ze=A[5],at=A[6],et=A[7],N=A[8],P=A[9],W=A[10],ie=A[11],oe=A[12],ne=A[13],Ce=A[14],pe=A[15];for(d=0;d<m*3;++d)M[d]=0;for(d=I;d<L;++d){for(se=d*m+R|0,S=(d-3)%3,le=S*m|0,q=S*(m+1)|0,_=0;_<m;++_)M[le+_]=0;if(Y=0,d<L-1){for(_=R;_<U;++_,++se)if(K=x[se],Z=-K+255,re=$[Z+x[se+Ne]]|$[Z+x[se+N]],re!=0&&(re&=$[Z+x[se+ye]]|$[Z+x[se+W]],re&=$[Z+x[se+be]]|$[Z+x[se+oe]],re&=$[Z+x[se+at]]|$[Z+x[se+Ce]],re!=0)){if(re&=$[Z+x[se+Ae]]|$[Z+x[se+P]],re&=$[Z+x[se+qe]]|$[Z+x[se+ie]],re&=$[Z+x[se+ze]]|$[Z+x[se+ne]],re&=$[Z+x[se+et]]|$[Z+x[se+pe]],re&1)for(v=K-te,z=0,y=0;y<p;++y)if(b=x[se+A[y]],b<v){if(++z,z>f){++Y,T[q+Y]=_,M[le+_]=J(x,se,A,C,te);break}}else z=0;if(re&2)for(v=K+te,z=0,y=0;y<p;++y)if(b=x[se+A[y]],b>v){if(++z,z>f){++Y,T[q+Y]=_,M[le+_]=J(x,se,A,C,te);break}}else z=0}}if(T[q+m]=Y,d!=I)for(S=(d-4+3)%3,he=S*m|0,q=S*(m+1)|0,S=(d-5+3)%3,_e=S*m|0,Y=T[q+m],y=0;y<Y;++y)_=T[q+y],Ze=_+1|0,O=_-1|0,Oe=M[he+_],Oe>M[he+Ze]&&Oe>M[he+O]&&Oe>M[_e+O]&&Oe>M[_e+_]&&Oe>M[_e+Ze]&&Oe>M[le+O]&&Oe>M[le+_]&&Oe>M[le+Ze]&&(G=h[B],G.x=_,G.y=d-1,G.score=Oe,B++)}return F.cache.put_buffer(E),F.cache.put_buffer(w),B}}})();i.fast_corners=e,e.set_threshold(20)})(F);(function(i){"use strict";var e=(function(){var t=function(r,a,s,o,l,c,h,u,f,p){var x=0,m=0,g=u*s+h|0,d=g;for(x=u;x<p;++x,g+=s,d=g)for(m=h;m<f;++m,++d)a[d]=-4*r[d]+r[d+l]+r[d-l]+r[d+c]+r[d-c]},n=function(r,a,s,o,l,c,h){var u=-2*r[a]+r[a+o]+r[a-o],f=-2*r[a]+r[a+l]+r[a-l],p=r[a+c]+r[a-c]-r[a+h]-r[a-h],x=Math.sqrt((u-f)*(u-f)+4*p*p)|0;return Math.min(Math.abs(s-x),Math.abs(-(s+x)))};return{laplacian_threshold:30,min_eigen_value_threshold:25,detect:function(r,a,s){typeof s>"u"&&(s=5);var o=0,l=0,c=r.cols,h=r.rows,u=r.data,f=5,p=5*c|0,x=3+3*c|0,m=3-3*c|0,g=F.cache.get_buffer(c*h<<2),d=g.i32,_=0,y=0,v=0,b=0,S,E=0,w=this.laplacian_threshold,M=this.min_eigen_value_threshold,T=Math.max(5,s)|0,A=Math.max(3,s)|0,C=Math.min(c-5,c-s)|0,I=Math.min(h-3,h-s)|0;for(o=c*h;--o>=0;)d[o]=0;for(t(u,d,c,h,f,p,T,A,C,I),y=A*c+T|0,l=A;l<I;++l,y+=c)for(o=T,v=y;o<C;++o,++v)_=d[v],(_<-w&&_<d[v-1]&&_<d[v+1]&&_<d[v-c]&&_<d[v+c]&&_<d[v-c-1]&&_<d[v+c-1]&&_<d[v-c+1]&&_<d[v+c+1]||_>w&&_>d[v-1]&&_>d[v+1]&&_>d[v-c]&&_>d[v+c]&&_>d[v-c-1]&&_>d[v+c-1]&&_>d[v-c+1]&&_>d[v+c+1])&&(b=n(u,v,_,f,p,x,m),b>M&&(S=a[E],S.x=o,S.y=l,S.score=b,++E,++o,++v));return F.cache.put_buffer(g),E}}})();i.yape06=e})(F);(function(i){"use strict";var e=(function(){var t=function(o,l,c){var h=0,u,f;for(u=c,f=0;f<u;f++,h++)u=Math.sqrt(c*c-f*f)+.5|0,l[h]=u+o*f;for(u--;u<f&&u>=0;u--,h++)f=Math.sqrt(c*c-u*u)+.5|0,l[h]=u+o*f;for(;-u<f;u--,h++)f=Math.sqrt(c*c-u*u)+.5|0,l[h]=u+o*f;for(f--;f>=0;f--,h++)u=-Math.sqrt(c*c-f*f)-.5|0,l[h]=u+o*f;for(;f>u;f--,h++)u=-Math.sqrt(c*c-f*f)-.5|0,l[h]=u+o*f;for(u++;u<=0;u++,h++)f=-Math.sqrt(c*c-u*u)-.5|0,l[h]=u+o*f;for(;u<-f;u++,h++)f=-Math.sqrt(c*c-u*u)-.5|0,l[h]=u+o*f;for(f++;f<0;f++,h++)u=Math.sqrt(c*c-f*f)+.5|0,l[h]=u+o*f;return l[h]=l[0],l[h+1]=l[1],h},n=function(o,l,c){var h=0;return o[l+1]!=0&&h++,o[l-1]!=0&&h++,o[l+c]!=0&&h++,o[l+c+1]!=0&&h++,o[l+c-1]!=0&&h++,o[l-c]!=0&&h++,o[l-c+1]!=0&&h++,o[l-c-1]!=0&&h++,h},r=function(o,l,c,h,u){var f,p;if(c>0)for(l-=h*u,p=-u;p<=u;++p){for(f=-u;f<=u;++f)if(o[l+f]>c)return!1;l+=h}else for(l-=h*u,p=-u;p<=u;++p){for(f=-u;f<=u;++f)if(o[l+f]<c)return!1;l+=h}return!0},a=function(o,l,c,h,u,f,p,x){var m=0,g=0,d=p-1|0,_=0,y=0,v=0,b=0,S=0;if(_=o[l+f[g]],_<=u)if(_>=h)if(y=o[l+f[d]],y<=u)if(y>=h){c[l]=0;return}else if(d++,v=o[l+f[d]],v>u)if(d++,b=o[l+f[d]],b>u)S=3;else if(b<h)S=6;else{c[l]=0;return}else if(d++,b=o[l+f[d]],b>u)S=7;else if(b<h)S=2;else{c[l]=0;return}else if(d++,v=o[l+f[d]],v>u)if(d++,b=o[l+f[d]],b>u)S=3;else if(b<h)S=6;else{c[l]=0;return}else if(v<h)if(d++,b=o[l+f[d]],b>u)S=7;else if(b<h)S=2;else{c[l]=0;return}else{c[l]=0;return}else{if(y=o[l+f[d]],y>u){c[l]=0;return}if(d++,v=o[l+f[d]],v>u){c[l]=0;return}if(d++,b=o[l+f[d]],b>u){c[l]=0;return}S=1}else{if(y=o[l+f[d]],y<h){c[l]=0;return}if(d++,v=o[l+f[d]],v<h){c[l]=0;return}if(d++,b=o[l+f[d]],b<h){c[l]=0;return}S=0}for(g=1;g<=p;g++)switch(_=o[l+f[g]],S){case 0:if(_>u){if(v=b,d++,b=o[l+f[d]],b<h){c[l]=0;return}{m-=_+v,S=0;break}}if(_<h){if(v>u){c[l]=0;return}if(b>u){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b>u){c[l]=0;return}{m-=_+v,S=8;break}}if(v<=u){c[l]=0;return}if(b<=u){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{c[l]=0;return}case 1:if(_<h){if(v=b,d++,b=o[l+f[d]],b>u){c[l]=0;return}{m-=_+v,S=1;break}}if(_>u){if(v<h){c[l]=0;return}if(b<h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b<h){c[l]=0;return}{m-=_+v,S=9;break}}if(v>=h){c[l]=0;return}if(b>=h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b<h){m-=_+v,S=2;break}if(b>u){m-=_+v,S=7;break}{c[l]=0;return}case 2:if(_>u){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],_<h){if(b>u){c[l]=0;return}{m-=_+v,S=4;break}}if(b>u){m-=_+v,S=7;break}if(b<h){m-=_+v,S=2;break}{c[l]=0;return}case 3:if(_<h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],_>u){if(b<h){c[l]=0;return}{m-=_+v,S=5;break}}if(b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{c[l]=0;return}case 4:if(_>u){c[l]=0;return}if(_<h){if(v=b,d++,b=o[l+f[d]],b>u){c[l]=0;return}{m-=_+v,S=1;break}}if(b>=h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b<h){m-=_+v,S=2;break}if(b>u){m-=_+v,S=7;break}{c[l]=0;return}case 5:if(_<h){c[l]=0;return}if(_>u){if(v=b,d++,b=o[l+f[d]],b<h){c[l]=0;return}{m-=_+v,S=0;break}}if(b<=u){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{c[l]=0;return}case 7:if(_>u){c[l]=0;return}if(_<h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b>u){m-=_+v,S=3;break}if(b<h){m-=_+v,S=6;break}{c[l]=0;return}case 6:if(_>u){c[l]=0;return}if(_<h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b<h){m-=_+v,S=2;break}if(b>u){m-=_+v,S=7;break}{c[l]=0;return}case 8:if(_>u){if(b<h){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b<h){c[l]=0;return}{m-=_+v,S=9;break}}if(_<h){if(v=b,d++,b=o[l+f[d]],b>u){c[l]=0;return}{m-=_+v,S=1;break}}{c[l]=0;return}case 9:if(_<h){if(b>u){c[l]=0;return}if(v=b,d++,b=o[l+f[d]],b>u){c[l]=0;return}{m-=_+v,S=8;break}}if(_>u){if(v=b,d++,b=o[l+f[d]],b<h){c[l]=0;return}{m-=_+v,S=0;break}}{c[l]=0;return}default:break}c[l]=m+x*o[l]},s=(function(){function o(l,c,h){this.dirs=new Int32Array(1024),this.dirs_count=t(l,this.dirs,h)|0,this.scores=new Int32Array(l*c),this.radius=h|0}return o})();return{level_tables:[],tau:7,init:function(o,l,c,h){typeof h>"u"&&(h=1);var u;for(c=Math.min(c,7),c=Math.max(c,3),u=0;u<h;++u)this.level_tables[u]=new s(o>>u,l>>u,c)},detect:function(o,l,c){typeof c>"u"&&(c=4);var h=this.level_tables[0],u=h.radius|0,f=u-1|0,p=h.dirs,x=h.dirs_count|0,m=x>>1,g=o.data,d=o.cols|0,_=o.rows|0,y=d>>1,v=h.scores,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C=0,I=this.tau|0,L=0,R,U=Math.max(u+1,c)|0,z=Math.max(u+1,c)|0,B=Math.min(d-u-2,d-c)|0,G=Math.min(_-u-2,_-c)|0;for(E=z*d+U|0,S=z;S<G;++S,E+=d)for(b=U,w=E;b<B;++b,++w)M=g[w]+I,T=g[w]-I,T<g[w+u]&&g[w+u]<M&&T<g[w-u]&&g[w-u]<M?v[w]=0:a(g,w,v,T,M,p,m,x);for(E=z*d+U|0,S=z;S<G;++S,E+=d)for(b=U,w=E;b<B;++b,++w)C=v[w],A=Math.abs(C),A<5?(++b,++w):n(v,w,d)>=3&&r(v,w,C,y,u)&&(R=l[L],R.x=b,R.y=S,R.score=A,++L,b+=f,w+=f);return L}}})();i.yape=e})(F);(function(i){"use strict";var e=(function(){var t=new Int32Array([8,-3,9,5,4,2,7,-12,-11,9,-8,2,7,-12,12,-13,2,-13,2,12,1,-7,1,6,-2,-10,-2,-4,-13,-13,-11,-8,-13,-3,-12,-9,10,4,11,9,-13,-8,-8,-9,-11,7,-9,12,7,7,12,6,-4,-5,-3,0,-13,2,-12,-3,-9,0,-7,5,12,-6,12,-1,-3,6,-2,12,-6,-13,-4,-8,11,-13,12,-8,4,7,5,1,5,-3,10,-3,3,-7,6,12,-8,-7,-6,-2,-2,11,-1,-10,-13,12,-8,10,-7,3,-5,-3,-4,2,-3,7,-10,-12,-6,11,5,-12,6,-7,5,-6,7,-1,1,0,4,-5,9,11,11,-13,4,7,4,12,2,-1,4,4,-4,-12,-2,7,-8,-5,-7,-10,4,11,9,12,0,-8,1,-13,-13,-2,-8,2,-3,-2,-2,3,-6,9,-4,-9,8,12,10,7,0,9,1,3,7,-5,11,-10,-13,-6,-11,0,10,7,12,1,-6,-3,-6,12,10,-9,12,-4,-13,8,-8,-12,-13,0,-8,-4,3,3,7,8,5,7,10,-7,-1,7,1,-12,3,-10,5,6,2,-4,3,-10,-13,0,-13,5,-13,-7,-12,12,-13,3,-11,8,-7,12,-4,7,6,-10,12,8,-9,-1,-7,-6,-2,-5,0,12,-12,5,-7,5,3,-10,8,-13,-7,-7,-4,5,-3,-2,-1,-7,2,9,5,-11,-11,-13,-5,-13,-1,6,0,-1,5,-3,5,2,-4,-13,-4,12,-9,-6,-9,6,-12,-10,-8,-4,10,2,12,-3,7,12,12,12,-7,-13,-6,5,-4,9,-3,4,7,-1,12,2,-7,6,-5,1,-13,11,-12,5,-3,7,-2,-6,7,-8,12,-7,-13,-7,-11,-12,1,-3,12,12,2,-6,3,0,-4,3,-2,-13,-1,-13,1,9,7,1,8,-6,1,-1,3,12,9,1,12,6,-1,-9,-1,3,-13,-13,-10,5,7,7,10,12,12,-5,12,9,6,3,7,11,5,-13,6,10,2,-12,2,3,3,8,4,-6,2,6,12,-13,9,-12,10,3,-8,4,-7,9,-11,12,-4,-6,1,12,2,-8,6,-9,7,-4,2,3,3,-2,6,3,11,0,3,-3,8,-8,7,8,9,3,-11,-5,-6,-4,-10,11,-5,10,-5,-8,-3,12,-10,5,-9,0,8,-1,12,-6,4,-6,6,-11,-10,12,-8,7,4,-2,6,7,-2,0,-2,12,-5,-8,-5,2,7,-6,10,12,-9,-13,-8,-8,-5,-13,-5,-2,8,-8,9,-13,-9,-11,-9,0,1,-8,1,-2,7,-4,9,1,-2,1,-1,-4,11,-6,12,-11,-12,-9,-6,4,3,7,7,12,5,5,10,8,0,-4,2,8,-9,12,-5,-13,0,7,2,12,-1,2,1,7,5,11,7,-9,3,5,6,-8,-13,-4,-8,9,-5,9,-3,-3,-4,-7,-3,-12,6,5,8,0,-7,6,-6,12,-13,6,-5,-2,1,-10,3,10,4,1,8,-4,-2,-2,2,-13,2,-12,12,12,-2,-13,0,-6,4,1,9,3,-6,-10,-3,-5,-3,-13,-1,1,7,5,12,-11,4,-2,5,-7,-13,9,-9,-5,7,1,8,6,7,-8,7,6,-7,-4,-7,1,-8,11,-7,-8,-13,6,-12,-8,2,4,3,9,10,-5,12,3,-6,-5,-6,7,8,-3,9,-8,2,-12,2,8,-11,-2,-10,3,-12,-13,-7,-9,-11,0,-10,-5,5,-3,11,8,-2,-13,-1,12,-1,-8,0,9,-13,-11,-12,-5,-10,-2,-10,11,-3,9,-2,-13,2,-3,3,2,-9,-13,-4,0,-4,6,-3,-10,-4,12,-2,-7,-6,-11,-4,9,6,-3,6,11,-13,11,-5,5,11,11,12,6,7,-5,12,-2,-1,12,0,7,-4,-8,-3,-2,-7,1,-6,7,-13,-12,-8,-13,-7,-2,-6,-8,-8,5,-6,-9,-5,-1,-4,5,-13,7,-8,10,1,5,5,-13,1,0,10,-13,9,12,10,-1,5,-8,10,-9,-1,11,1,-13,-9,-3,-6,2,-1,-10,1,12,-13,1,-8,-10,8,-11,10,-6,2,-13,3,-6,7,-13,12,-9,-10,-10,-5,-7,-10,-8,-8,-13,4,-6,8,5,3,12,8,-13,-4,2,-3,-3,5,-13,10,-12,4,-13,5,-1,-9,9,-4,3,0,3,3,-9,-12,1,-6,1,3,2,4,-8,-10,-10,-10,9,8,-13,12,12,-8,-12,-6,-5,2,2,3,7,10,6,11,-8,6,8,8,-12,-7,10,-6,5,-3,-9,-3,9,-1,-13,-1,5,-3,-7,-3,4,-8,-2,-8,3,4,2,12,12,2,-5,3,11,6,-9,11,-13,3,-1,7,12,11,-1,12,4,-3,0,-3,6,4,-11,4,12,2,-4,2,1,-10,-6,-8,1,-13,7,-11,1,-13,12,-11,-13,6,0,11,-13,0,-1,1,4,-13,3,-9,-2,-9,8,-6,-3,-13,-6,-8,-2,5,-9,8,10,2,7,3,-9,-1,-6,-1,-1,9,5,11,-2,11,-3,12,-8,3,0,3,5,-1,4,0,10,3,-6,4,5,-13,0,-10,5,5,8,12,11,8,9,9,-6,7,-4,8,-12,-10,4,-10,9,7,3,12,4,9,-7,10,-2,7,0,12,-2,-1,-6,0,-11]),n=new F.matrix_t(3,3,F.F32_t|F.C1_t),r=new F.matrix_t(32,32,F.U8_t|F.C1_t),a=function(s,o,l,c,h,u){var f=Math.cos(l),p=Math.sin(l);n.data[0]=f,n.data[1]=-p,n.data[2]=(-f+p)*u*.5+c,n.data[3]=p,n.data[4]=f,n.data[5]=(-p-f)*u*.5+h,F.imgproc.warp_affine(s,o,n,128)};return{describe:function(s,o,l,c){var h=32,u=0,f=0,p=0,x=0,m=0,g=0,d=0,_=0,y=s.data,v=s.cols,b=s.rows,S=r.data,E=528,w=0;c.type&F.U8_t?c.resize(h,l,1):(c.type=F.U8_t,c.cols=h,c.rows=l,c.channel=1,c.allocate());var M=c.data,T=0;for(u=0;u<l;++u){for(p=o[u].x,x=o[u].y,m=o[u].angle,a(s,r,m,p,x,32),w=0,f=0;f<h;++f)g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_=g<d|0,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<1,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<2,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<3,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<4,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<5,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<6,g=S[E+t[w+1]*32+t[w]],w+=2,d=S[E+t[w+1]*32+t[w]],w+=2,_|=(g<d)<<7,M[T+f]=_;T+=h}}}})();i.orb=e})(F);(function(i){"use strict";var e=(function(){var t=F.imgproc.scharr_derivatives;return{track:function(n,r,a,s,o,l,c,h,u,f){typeof c>"u"&&(c=30),typeof h>"u"&&(h=new Uint8Array(o)),typeof u>"u"&&(u=.01),typeof f>"u"&&(f=1e-4);var p=(l-1)*.5,x=l*l|0,m=x<<1,g=n.data,d=r.data,_=g[0].data,y=d[0].data,v=g[0].cols,b=g[0].rows,S=0,E=0,w=F.cache.get_buffer(x<<2),M=F.cache.get_buffer(m<<2),T=F.cache.get_buffer(b*(v<<1)<<2),A=new F.matrix_t(v,b,F.S32C2_t,T.data),C=w.i32,I=M.i32,L=T.i32,R=0,U=0,z=0,B=0,G=0,J=0,$=0,te=0,K=0,Z=0,re=0,Y=0,q=0,le=0,se=0,he=0,_e=0,Ze=0,O=0,Oe=0,Ne=0,Ae=0,ye=0,qe=0,be=0,ze=0,at=0,et=0,N=0,P=0,W=0,ie=0,oe=0,ne=14,Ce=14,pe=Ce-5,Pe=1<<pe-1,Te=1<<ne,de=1<<Ce-1,ve=1/(1<<20),De=0,Ee=0,xe=0,Fe=0,k=0,ue=0,ge=0,Se=0,ce=0,ae=0,Re=0,Xe=0,ht=11920929e-14;for(u*=u;Oe<o;++Oe)h[Oe]=1;var tt=n.levels-1|0;for(qe=tt;qe>=0;--qe)for($=1/(1<<qe),S=v>>qe,E=b>>qe,R=S<<1,_=g[qe].data,y=d[qe].data,et=S-l|0,N=E-l|0,t(g[qe],A),be=0;be<o;++be){if(Oe=be<<1,Ne=Oe+1,te=a[Oe]*$,K=a[Ne]*$,qe==tt?(Z=te,re=K):(Z=s[Oe]*2,re=s[Ne]*2),s[Oe]=Z,s[Ne]=re,te-=p,K-=p,he=te|0,_e=K|0,Ae=he<=at|he>=et|_e<=at|_e>=N,Ae!=0){qe==0&&(h[be]=0);continue}for(P=te-he,W=K-_e,De=(1-P)*(1-W)*Te+.5|0,Ee=P*(1-W)*Te+.5|0,xe=(1-P)*W*Te+.5|0,Fe=Te-De-Ee-xe,Se=0,ce=0,ae=0,ye=0;ye<l;++ye)for(U=(ye+_e)*S+he|0,z=U<<1,B=ye*l|0,G=B<<1,Ae=0;Ae<l;++Ae,++U,++B,z+=2)k=_[U]*De+_[U+1]*Ee+_[U+S]*xe+_[U+S+1]*Fe,k=k+Pe>>pe,ue=L[z]*De+L[z+2]*Ee+L[z+R]*xe+L[z+R+2]*Fe,ue=ue+de>>Ce,ge=L[z+1]*De+L[z+3]*Ee+L[z+R+1]*xe+L[z+R+3]*Fe,ge=ge+de>>Ce,C[B]=k,I[G++]=ue,I[G++]=ge,Se+=ue*ue,ce+=ue*ge,ae+=ge*ge;if(Se*=ve,ce*=ve,ae*=ve,Re=Se*ae-ce*ce,Xe=(ae+Se-Math.sqrt((Se-ae)*(Se-ae)+4*ce*ce))/m,Xe<f||Re<ht){qe==0&&(h[be]=0);continue}for(Re=1/Re,Z-=p,re-=p,Y=0,q=0,ze=0;ze<c;++ze){if(Ze=Z|0,O=re|0,Ae=Ze<=at|Ze>=et|O<=at|O>=N,Ae!=0){qe==0&&(h[be]=0);break}for(P=Z-Ze,W=re-O,De=(1-P)*(1-W)*Te+.5|0,Ee=P*(1-W)*Te+.5|0,xe=(1-P)*W*Te+.5|0,Fe=Te-De-Ee-xe,ie=0,oe=0,ye=0;ye<l;++ye)for(J=(ye+O)*S+Ze|0,B=ye*l|0,G=B<<1,Ae=0;Ae<l;++Ae,++J,++B)k=y[J]*De+y[J+1]*Ee+y[J+S]*xe+y[J+S+1]*Fe,k=k+Pe>>pe,k=k-C[B],ie+=k*I[G++],oe+=k*I[G++];if(ie*=ve,oe*=ve,le=(ce*oe-ae*ie)*Re,se=(ce*ie-Se*oe)*Re,Z+=le,re+=se,s[Oe]=Z+p,s[Ne]=re+p,le*le+se*se<=u)break;if(ze>0&&Math.abs(le+Y)<.01&&Math.abs(se+q)<.01){s[Oe]-=le*.5,s[Ne]-=se*.5;break}Y=le,q=se}}F.cache.put_buffer(w),F.cache.put_buffer(M),F.cache.put_buffer(T)}}})();i.optical_flow_lk=e})(F);(function(i){"use strict";var e=(function(){var t=function(n,r){var a=n.width*.25+.5|0;return r.x<=n.x+a&&r.x>=n.x-a&&r.y<=n.y+a&&r.y>=n.y-a&&r.width<=n.width*1.5+.5|0&&r.width*1.5+.5|0>=n.width};return{edges_density:.07,detect_single_scale:function(n,r,a,s,o,l,c,h){var u=h.size[0]*c|0,f=h.size[1]*c|0,p=.5*c+1.5|0,x=p,m,g,d,_,y,v=o-u|0,b=l-f|0,S=o+1|0,E,w,M,T,A=1/(u*f),C,I,L,R,U,z,B,G=!0,J,$,te,K,Z,re,Y,q,le,se,he,_e=0,Ze=u,O=f*S,Oe=O+u,Ne=u*f*255*this.edges_density|0,Ae=[];for(y=0;y<b;y+=x)for(_e=y*S,_=0;_<v;_+=p,_e+=p){if(w=n[_e]-n[_e+Ze]-n[_e+O]+n[_e+Oe],s&&(E=s[_e]-s[_e+Ze]-s[_e+O]+s[_e+Oe],E<Ne||w<20)){_+=p,_e+=p;continue}for(w*=A,M=(r[_e]-r[_e+Ze]-r[_e+O]+r[_e+Oe])*A-w*w,T=M>0?Math.sqrt(M):1,C=h.complexClassifiers,U=C.length,G=!0,m=0;m<U;++m){for(I=C[m],J=I.threshold,L=I.simpleClassifiers,z=L.length,$=0,g=0;g<z;++g){if(R=L[g],te=0,Z=R.features,B=Z.length,R.tilted===1)for(d=0;d<B;++d)K=Z[d],re=~~(_+K[0]*c)+~~(y+K[1]*c)*S,se=~~(K[2]*c),he=~~(K[3]*c),Y=se*S,q=he*S,te+=(a[re]-a[re+se+Y]-a[re-he+q]+a[re+se-he+Y+q])*K[4];else for(d=0;d<B;++d)K=Z[d],re=~~(_+K[0]*c)+~~(y+K[1]*c)*S,se=~~(K[2]*c),he=~~(K[3]*c),q=he*S,te+=(n[re]-n[re+se]-n[re+q]+n[re+q+se])*K[4];$+=te*A<R.threshold*T?R.left_val:R.right_val}if($<J){G=!1;break}}G&&(Ae.push({x:_,y,width:u,height:f,neighbor:1,confidence:$}),_+=p,_e+=p)}return Ae},detect_multi_scale:function(n,r,a,s,o,l,c,h,u){typeof h>"u"&&(h=1.2),typeof u>"u"&&(u=1);for(var f=c.size[0],p=c.size[1],x=[];u*f<o&&u*p<l;)x=x.concat(this.detect_single_scale(n,r,a,s,o,l,u,c)),u*=h;return x},group_rectangles:function(n,r){typeof r>"u"&&(r=1);var a,s,o=n.length,l=[];for(a=0;a<o;++a)l[a]={parent:-1,element:n[a],rank:0};for(a=0;a<o;++a)if(l[a].element){for(var c=a;l[c].parent!=-1;)c=l[c].parent;for(s=0;s<o;++s)if(a!=s&&l[s].element&&t(l[a].element,l[s].element)){for(var h=s;l[h].parent!=-1;)h=l[h].parent;if(h!=c){l[c].rank>l[h].rank?l[h].parent=c:(l[c].parent=h,l[c].rank==l[h].rank&&l[h].rank++,c=h);for(var u,f=s;l[f].parent!=-1;)u=f,f=l[f].parent,l[u].parent=c;for(f=a;l[f].parent!=-1;)u=f,f=l[f].parent,l[u].parent=c}}}var p=[],x=0;for(a=0;a<o;a++){s=-1;var m=a;if(l[m].element){for(;l[m].parent!=-1;)m=l[m].parent;l[m].rank>=0&&(l[m].rank=~x++),s=~l[m].rank}p[a]=s}var g=[];for(a=0;a<x+1;++a)g[a]={neighbors:0,x:0,y:0,width:0,height:0,confidence:0};for(a=0;a<o;++a){var d=n[a],_=p[a];g[_].neighbors==0&&(g[_].confidence=d.confidence),++g[_].neighbors,g[_].x+=d.x,g[_].y+=d.y,g[_].width+=d.width,g[_].height+=d.height,g[_].confidence=Math.max(g[_].confidence,d.confidence)}var y=[];for(a=0;a<x;++a)o=g[a].neighbors,o>=r&&y.push({x:(g[a].x*2+o)/(2*o),y:(g[a].y*2+o)/(2*o),width:(g[a].width*2+o)/(2*o),height:(g[a].height*2+o)/(2*o),neighbors:g[a].neighbors,confidence:g[a].confidence});var v=[];for(o=y.length,a=0;a<o;++a){var d=y[a],b=!0;for(s=0;s<o;++s){var S=y[s],E=S.width*.25+.5|0;if(a!=s&&d.x>=S.x-E&&d.y>=S.y-E&&d.x+d.width<=S.x+S.width+E&&d.y+d.height<=S.y+S.height+E&&(S.neighbors>Math.max(3,d.neighbors)||d.neighbors<3)){b=!1;break}}b&&v.push(d)}return v}}})();i.haar=e})(F);(function(i){"use strict";var e=(function(){var t=function(r,a){var s=r.width*.25+.5|0;return a.x<=r.x+s&&a.x>=r.x-s&&a.y<=r.y+s&&a.y>=r.y-s&&a.width<=r.width*1.5+.5|0&&a.width*1.5+.5|0>=r.width},n=new F.pyramid_t(1);return{interval:4,scale:1.1486,next:5,scale_to:1,prepare_cascade:function(r){for(var a=r.stage_classifier.length,s=0;s<a;s++)for(var o=r.stage_classifier[s].feature,l=r.stage_classifier[s].count,c=r.stage_classifier[s]._feature=new Array(l),h=0;h<l;h++)c[h]={size:o[h].size,px:new Array(o[h].size),pz:new Array(o[h].size),nx:new Array(o[h].size),nz:new Array(o[h].size)}},build_pyramid:function(r,a,s,o){typeof o>"u"&&(o=4);var l=r.cols,c=r.rows,h=0,u=0,f=0,p=!1,x=r,m=r,g=F.U8_t|F.C1_t;this.interval=o,this.scale=Math.pow(2,1/(this.interval+1)),this.next=this.interval+1|0,this.scale_to=Math.log(Math.min(l/a,c/s))/Math.log(this.scale)|0;var d=(this.scale_to+this.next*2)*4|0;for(n.levels!=d&&(n.levels=d,n.data=new Array(d),p=!0,n.data[0]=r),h=1;h<=this.interval;++h)u=l/Math.pow(this.scale,h)|0,f=c/Math.pow(this.scale,h)|0,x=n.data[h<<2],(p||u!=x.cols||f!=x.rows)&&(n.data[h<<2]=new F.matrix_t(u,f,g),x=n.data[h<<2]),F.imgproc.resample(r,x,u,f);for(h=this.next;h<this.scale_to+this.next*2;++h)m=n.data[(h<<2)-(this.next<<2)],x=n.data[h<<2],u=m.cols>>1,f=m.rows>>1,(p||u!=x.cols||f!=x.rows)&&(n.data[h<<2]=new F.matrix_t(u,f,g),x=n.data[h<<2]),F.imgproc.pyrdown(m,x);for(h=this.next*2;h<this.scale_to+this.next*2;++h)m=n.data[(h<<2)-(this.next<<2)],u=m.cols>>1,f=m.rows>>1,x=n.data[(h<<2)+1],(p||u!=x.cols||f!=x.rows)&&(n.data[(h<<2)+1]=new F.matrix_t(u,f,g),x=n.data[(h<<2)+1]),F.imgproc.pyrdown(m,x,1,0),x=n.data[(h<<2)+2],(p||u!=x.cols||f!=x.rows)&&(n.data[(h<<2)+2]=new F.matrix_t(u,f,g),x=n.data[(h<<2)+2]),F.imgproc.pyrdown(m,x,0,1),x=n.data[(h<<2)+3],(p||u!=x.cols||f!=x.rows)&&(n.data[(h<<2)+3]=new F.matrix_t(u,f,g),x=n.data[(h<<2)+3]),F.imgproc.pyrdown(m,x,1,1);return n},detect:function(r,a){var s=this.interval,o=this.scale,l=this.next,c=this.scale_to,h=0,u=0,f=0,p=0,x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0,w=0,M=0,T=0,A=0,C,I,L,R,U,z=!0,B=!0,G=1,J=1,$=[0,1,0,1],te=[0,0,1,1],K=[],Z=r.data,re=1,Y=2,q=4,le=[],se=[0,0,0],he=[0,0,0],_e=[0,0,0];for(h=0;h<c;h++){for(w=h<<2,M=Z[w+(l<<3)].cols-(a.width>>2),T=Z[w+(l<<3)].rows-(a.height>>2),he[0]=Z[w].cols*re,he[1]=Z[w+(l<<2)].cols*re,he[2]=Z[w+(l<<3)].cols*re,_e[0]=Z[w].cols*q-M*q,_e[1]=Z[w+(l<<2)].cols*Y-M*Y,_e[2]=Z[w+(l<<3)].cols*re-M*re,d=a.stage_classifier.length,u=0;u<d;u++)for(L=a.stage_classifier[u].feature,I=a.stage_classifier[u]._feature,_=a.stage_classifier[u].count,f=0;f<_;f++)for(R=I[f],U=L[f],y=U.size|0,g=0;g<y;g++)R.px[g]=U.px[g]*re+U.py[g]*he[U.pz[g]],R.pz[g]=U.pz[g],R.nx[g]=U.nx[g]*re+U.ny[g]*he[U.nz[g]],R.nz[g]=U.nz[g];for(le[0]=Z[w].data,le[1]=Z[w+(l<<2)].data,g=0;g<4;g++)for(le[2]=Z[w+(l<<3)+g].data,se[0]=$[g]*Y+te[g]*(Z[w].cols*Y),se[1]=$[g]*re+te[g]*(Z[w+(l<<2)].cols*re),se[2]=0,m=0;m<T;m++){for(x=0;x<M;x++){for(A=0,z=!0,d=a.stage_classifier.length,u=0;u<d;u++){for(A=0,C=a.stage_classifier[u].alpha,I=a.stage_classifier[u]._feature,_=a.stage_classifier[u].count,f=0;f<_;f++)if(R=I[f],b=le[R.pz[0]][se[R.pz[0]]+R.px[0]],S=le[R.nz[0]][se[R.nz[0]]+R.nx[0]],b<=S)A+=C[f<<1];else{for(B=!0,y=R.size,E=1;E<y;E++){if(R.pz[E]>=0&&(v=le[R.pz[E]][se[R.pz[E]]+R.px[E]],v<b)){if(v<=S){B=!1;break}b=v}if(R.nz[E]>=0&&(p=le[R.nz[E]][se[R.nz[E]]+R.nx[E]],p>S)){if(b<=p){B=!1;break}S=p}}A+=B?C[(f<<1)+1]:C[f<<1]}if(A<a.stage_classifier[u].threshold){z=!1;break}}z&&(K.push({x:(x*4+$[g]*2)*G,y:(m*4+te[g]*2)*J,width:a.width*G,height:a.height*J,neighbor:1,confidence:A}),++x,se[0]+=q,se[1]+=Y,se[2]+=re),se[0]+=q,se[1]+=Y,se[2]+=re}se[0]+=_e[0],se[1]+=_e[1],se[2]+=_e[2]}G*=o,J*=o}return K},group_rectangles:function(r,a){typeof a>"u"&&(a=1);var s,o,l=r.length,c=[];for(s=0;s<l;++s)c[s]={parent:-1,element:r[s],rank:0};for(s=0;s<l;++s)if(c[s].element){for(var h=s;c[h].parent!=-1;)h=c[h].parent;for(o=0;o<l;++o)if(s!=o&&c[o].element&&t(c[s].element,c[o].element)){for(var u=o;c[u].parent!=-1;)u=c[u].parent;if(u!=h){c[h].rank>c[u].rank?c[u].parent=h:(c[h].parent=u,c[h].rank==c[u].rank&&c[u].rank++,h=u);for(var f,p=o;c[p].parent!=-1;)f=p,p=c[p].parent,c[f].parent=h;for(p=s;c[p].parent!=-1;)f=p,p=c[p].parent,c[f].parent=h}}}var x=[],m=0;for(s=0;s<l;s++){o=-1;var g=s;if(c[g].element){for(;c[g].parent!=-1;)g=c[g].parent;c[g].rank>=0&&(c[g].rank=~m++),o=~c[g].rank}x[s]=o}var d=[];for(s=0;s<m+1;++s)d[s]={neighbors:0,x:0,y:0,width:0,height:0,confidence:0};for(s=0;s<l;++s){var _=r[s],y=x[s];d[y].neighbors==0&&(d[y].confidence=_.confidence),++d[y].neighbors,d[y].x+=_.x,d[y].y+=_.y,d[y].width+=_.width,d[y].height+=_.height,d[y].confidence=Math.max(d[y].confidence,_.confidence)}var v=[];for(s=0;s<m;++s)l=d[s].neighbors,l>=a&&v.push({x:(d[s].x*2+l)/(2*l),y:(d[s].y*2+l)/(2*l),width:(d[s].width*2+l)/(2*l),height:(d[s].height*2+l)/(2*l),neighbors:d[s].neighbors,confidence:d[s].confidence});var b=[];for(l=v.length,s=0;s<l;++s){var _=v[s],S=!0;for(o=0;o<l;++o){var E=v[o],w=E.width*.25+.5|0;if(s!=o&&_.x>=E.x-w&&_.y>=E.y-w&&_.x+_.width<=E.x+E.width+w&&_.y+_.height<=E.y+E.height+w&&(E.neighbors>Math.max(3,_.neighbors)||_.neighbors<3)){S=!1;break}}S&&b.push(_)}return b}}})();i.bbf=e})(F);(function(i){"use strict";typeof ea>"u"||typeof ea.exports>"u"?window.jsfeat=i:ea.exports=i})(F)});var Pf=Tl(If=>{var Ye=Ye||{};If.CV=Ye;Ye.Image=function(i,e,t){this.width=i||0,this.height=e||0,this.data=t||[]};Ye.grayscale=function(i,e){for(var t=i.data,n=e.data,r=t.length,a=0,s=0;a<r;a+=4)n[s++]=t[a]*.299+t[a+1]*.587+t[a+2]*.114+.5&255;return e.width=i.width,e.height=i.height,e};Ye.threshold=function(i,e,t){var n=i.data,r=e.data,a=n.length,s=[],o;for(o=0;o<256;++o)s[o]=o<=t?0:255;for(o=0;o<a;++o)r[o]=s[n[o]];return e.width=i.width,e.height=i.height,e};Ye.adaptiveThreshold=function(i,e,t,n){var r=i.data,a=e.data,s=r.length,o=[],l;for(Ye.stackBoxBlur(i,e,t),l=0;l<768;++l)o[l]=l-255<=-n?255:0;for(l=0;l<s;++l)a[l]=o[r[l]-a[l]+255];return e.width=i.width,e.height=i.height,e};Ye.otsu=function(i){var e=i.data,t=e.length,n=[],r=0,a=0,s=0,o=0,l=0,c=0,h,u,f;for(f=0;f<256;++f)n[f]=0;for(f=0;f<t;++f)n[e[f]]++;for(f=0;f<256;++f)a+=n[f]*f;for(f=0;f<256;++f)if(o+=n[f],o!==0){if(l=t-o,l===0)break;s+=n[f]*f,h=s/o-(a-s)/l,u=o*l*h*h,u>c&&(c=u,r=f)}return r};Ye.stackBoxBlurMult=[1,171,205,293,57,373,79,137,241,27,391,357,41,19,283,265];Ye.stackBoxBlurShift=[0,9,10,11,9,12,10,11,12,9,13,13,10,9,13,13];Ye.BlurStack=function(){this.color=0,this.next=null};Ye.stackBoxBlur=function(i,e,t){var n=i.data,r=e.data,a=i.height,s=i.width,o=a-1,l=s-1,c=t+t+1,h=t+1,u=Ye.stackBoxBlurMult[t],f=Ye.stackBoxBlurShift[t],p,x,m,g,d,_,y,v,b,S;for(p=x=new Ye.BlurStack,S=1;S<c;++S)p=p.next=new Ye.BlurStack;for(p.next=x,d=0,b=0;b<a;++b){for(_=d,m=n[d],g=h*m,p=x,S=0;S<h;++S)p.color=m,p=p.next;for(S=1;S<h;++S)p.color=n[d+S],g+=p.color,p=p.next;for(p=x,v=0;v<s;++v)r[d++]=g*u>>>f,y=v+h,y=_+(y<l?y:l),g-=p.color-n[y],p.color=n[y],p=p.next}for(v=0;v<s;++v){for(d=v,_=d+s,m=r[d],g=h*m,p=x,S=0;S<h;++S)p.color=m,p=p.next;for(S=1;S<h;++S)p.color=r[_],g+=p.color,p=p.next,_+=s;for(p=x,b=0;b<a;++b)r[d]=g*u>>>f,y=b+h,y=v+(y<o?y:o)*s,g-=p.color-r[y],p.color=r[y],p=p.next,d+=s}return e};Ye.gaussianBlur=function(i,e,t,n){var r=Ye.gaussianKernel(n);return e.width=i.width,e.height=i.height,t.width=i.width,t.height=i.height,Ye.gaussianBlurFilter(i,t,r,!0),Ye.gaussianBlurFilter(t,e,r,!1),e};Ye.gaussianBlurFilter=function(i,e,t,n){var r=i.data,a=e.data,s=i.height,o=i.width,l=0,c=t.length>>1,h,u,f,p,x;for(f=0;f<s;++f)for(p=0;p<o;++p){for(u=0,x=-c;x<=c;++x)n?(h=l+x,(p+x<0||p+x>=o)&&(h=l)):(h=l+x*o,(f+x<0||f+x>=s)&&(h=l)),u+=t[c+x]*r[h];a[l++]=n?u:u+.5&255}return e};Ye.gaussianKernel=function(i){var e=[[1],[.25,.5,.25],[.0625,.25,.375,.25,.0625],[.03125,.109375,.21875,.28125,.21875,.109375,.03125]],t=[],n,r,a,s,o,l;if(i<=7&&i%2===1)t=e[i>>1];else{for(n=(i-1)*.5,r=.8+.3*(n-1),a=-.5/(r*r),s=0,l=0;l<i;++l)o=l-n,s+=t[l]=Math.exp(a*o*o);for(s=1/s,l=0;l<i;++l)t[l]*=s}return t};Ye.findContours=function(i,e){var t=i.width,n=i.height,r=[],a,s,o,l,c,h,u,f,p;for(a=Ye.binaryBorder(i,e),s=Ye.neighborhoodDeltas(t+2),o=t+3,c=1,f=0;f<n;++f,o+=2)for(p=0;p<t;++p,++o)l=a[o],l!==0&&(h=u=!1,l===1&&a[o-1]===0?h=!0:l>=1&&a[o+1]===0&&(u=!0),(h||u)&&(++c,r.push(Ye.borderFollowing(a,o,c,{x:p,y:f},u,s))));return r};Ye.borderFollowing=function(i,e,t,n,r,a){var s=[],o,l,c,h,u,f;s.hole=r,h=u=r?0:4;do if(h=h-1&7,o=e+a[h],i[o]!==0)break;while(h!==u);if(h===u)i[e]=-t,s.push({x:n.x,y:n.y});else for(l=e,f=h^4;;){u=h;do c=l+a[++h];while(i[c]===0);if(h&=7,h-1>>>0<u>>>0?i[l]=-t:i[l]===1&&(i[l]=t),s.push({x:n.x,y:n.y}),f=h,n.x+=Ye.neighborhood[h][0],n.y+=Ye.neighborhood[h][1],c===e&&l===o)break;l=c,h=h+4&7}return s};Ye.neighborhood=[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1],[1,1]];Ye.neighborhoodDeltas=function(i){for(var e=[],t=Ye.neighborhood.length,n=0;n<t;++n)e[n]=Ye.neighborhood[n][0]+Ye.neighborhood[n][1]*i;return e.concat(e)};Ye.approxPolyDP=function(i,e){var t={start_index:0,end_index:0},n={start_index:0,end_index:0},r=[],a=[],s=i.length,o,l,c,h,u,f,p,x,m,g,d;for(e*=e,d=0,m=0;m<3;++m)for(u=0,d=(d+n.start_index)%s,l=i[d],++d===s&&(d=0),g=1;g<s;++g)o=i[d],++d===s&&(d=0),p=o.x-l.x,x=o.y-l.y,h=p*p+x*x,h>u&&(u=h,n.start_index=g);for(u<=e?r.push({x:l.x,y:l.y}):(t.start_index=d,t.end_index=n.start_index+=t.start_index,n.start_index-=n.start_index>=s?s:0,n.end_index=t.start_index,n.end_index<n.start_index&&(n.end_index+=s),a.push({start_index:n.start_index,end_index:n.end_index}),a.push({start_index:t.start_index,end_index:t.end_index}));a.length!==0;){if(t=a.pop(),c=i[t.end_index%s],l=i[d=t.start_index%s],++d===s&&(d=0),t.end_index<=t.start_index+1)f=!0;else{for(u=0,p=c.x-l.x,x=c.y-l.y,m=t.start_index+1;m<t.end_index;++m)o=i[d],++d===s&&(d=0),h=Math.abs((o.y-l.y)*p-(o.x-l.x)*x),h>u&&(u=h,n.start_index=m);f=u*u<=e*(p*p+x*x)}f?r.push({x:l.x,y:l.y}):(n.end_index=t.end_index,t.end_index=n.start_index,a.push({start_index:n.start_index,end_index:n.end_index}),a.push({start_index:t.start_index,end_index:t.end_index}))}return r};Ye.warp=function(i,e,t,n){var r=i.data,a=e.data,s=i.width,o=i.height,l=0,c,h,u,f,p,x,m,g,d,_,y,v,b,S,E,w,M,T,A,C,I,L,R;for(b=Ye.getPerspectiveTransform(t,n-1),S=b[8],E=b[2],w=b[5],L=0;L<n;++L)for(S+=b[7],E+=b[1],w+=b[4],M=S,T=E,A=w,R=0;R<n;++R)M+=b[6],T+=b[0],A+=b[3],C=T/M,I=A/M,c=C>>>0,h=c===s-1?c:c+1,u=C-c,f=1-u,p=I>>>0,x=p===o-1?p:p+1,m=I-p,g=1-m,d=_=p*s,y=v=x*s,a[l++]=g*(f*r[d+c]+u*r[_+h])+m*(f*r[y+c]+u*r[v+h])&255;return e.width=n,e.height=n,e};Ye.getPerspectiveTransform=function(i,e){var t=Ye.square2quad(i);return t[0]/=e,t[1]/=e,t[3]/=e,t[4]/=e,t[6]/=e,t[7]/=e,t};Ye.square2quad=function(i){var e=[],t,n,r,a,s,o,l;return t=i[0].x-i[1].x+i[2].x-i[3].x,n=i[0].y-i[1].y+i[2].y-i[3].y,t===0&&n===0?(e[0]=i[1].x-i[0].x,e[1]=i[2].x-i[1].x,e[2]=i[0].x,e[3]=i[1].y-i[0].y,e[4]=i[2].y-i[1].y,e[5]=i[0].y,e[6]=0,e[7]=0,e[8]=1):(r=i[1].x-i[2].x,a=i[3].x-i[2].x,s=i[1].y-i[2].y,o=i[3].y-i[2].y,l=r*o-a*s,e[6]=(t*o-a*n)/l,e[7]=(r*n-t*s)/l,e[8]=1,e[0]=i[1].x-i[0].x+e[6]*i[1].x,e[1]=i[3].x-i[0].x+e[7]*i[3].x,e[2]=i[0].x,e[3]=i[1].y-i[0].y+e[6]*i[1].y,e[4]=i[3].y-i[0].y+e[7]*i[3].y,e[5]=i[0].y),e};Ye.isContourConvex=function(i){var e=0,t=!0,n=i.length,r=0,a=0,s,o,l,c,h,u,f,p;for(o=i[n-1],s=i[0],h=s.x-o.x,u=s.y-o.y;r<n;++r){if(++a===n&&(a=0),o=s,s=i[a],f=s.x-o.x,p=s.y-o.y,l=f*u,c=p*h,e|=c>l?1:c<l?2:3,e===3){t=!1;break}h=f,u=p}return t};Ye.perimeter=function(i){for(var e=i.length,t=0,n=e-1,r=0,a,s;t<e;n=t++)a=i[t].x-i[n].x,s=i[t].y-i[n].y,r+=Math.sqrt(a*a+s*s);return r};Ye.minEdgeLength=function(i){for(var e=i.length,t=0,n=e-1,r=1/0,a,s,o;t<e;n=t++)s=i[t].x-i[n].x,o=i[t].y-i[n].y,a=s*s+o*o,a<r&&(r=a);return Math.sqrt(r)};Ye.countNonZero=function(i,e){var t=i.data,n=e.height,r=e.width,a=e.x+e.y*i.width,s=i.width-r,o=0,l,c;for(l=0;l<n;++l){for(c=0;c<r;++c)t[a++]!==0&&++o;a+=s}return o};Ye.binaryBorder=function(i,e){var t=i.data,n=i.height,r=i.width,a=0,s=0,o,l;for(l=-2;l<r;++l)e[s++]=0;for(o=0;o<n;++o){for(e[s++]=0,l=0;l<r;++l)e[s++]=t[a++]===0?0:1;e[s++]=0}for(l=-2;l<r;++l)e[s++]=0;return e}});var Lf=Tl(jc=>{var ft={},kt=jc.CV||Pf().CV;jc.AR=ft;ft.DICTIONARIES={ARUCO:{nBits:25,tau:3,codeList:[17318416,17318423,17318409,17318414,17318640,17318647,17318633,17318638,17318192,17318199,17318185,17318190,17318352,17318359,17318345,17318350,17325584,17325591,17325577,17325582,17325808,17325815,17325801,17325806,17325360,17325367,17325353,17325358,17325520,17325527,17325513,17325518,17311248,17311255,17311241,17311246,17311472,17311479,17311465,17311470,17311024,17311031,17311017,17311022,17311184,17311191,17311177,17311182,17316368,17316375,17316361,17316366,17316592,17316599,17316585,17316590,17316144,17316151,17316137,17316142,17316304,17316311,17316297,17316302,17547792,17547799,17547785,17547790,17548016,17548023,17548009,17548014,17547568,17547575,17547561,17547566,17547728,17547735,17547721,17547726,17554960,17554967,17554953,17554958,17555184,17555191,17555177,17555182,17554736,17554743,17554729,17554734,17554896,17554903,17554889,17554894,17540624,17540631,17540617,17540622,17540848,17540855,17540841,17540846,17540400,17540407,17540393,17540398,17540560,17540567,17540553,17540558,17545744,17545751,17545737,17545742,17545968,17545975,17545961,17545966,17545520,17545527,17545513,17545518,17545680,17545687,17545673,17545678,17089040,17089047,17089033,17089038,17089264,17089271,17089257,17089262,17088816,17088823,17088809,17088814,17088976,17088983,17088969,17088974,17096208,17096215,17096201,17096206,17096432,17096439,17096425,17096430,17095984,17095991,17095977,17095982,17096144,17096151,17096137,17096142,17081872,17081879,17081865,17081870,17082096,17082103,17082089,17082094,17081648,17081655,17081641,17081646,17081808,17081815,17081801,17081806,17086992,17086999,17086985,17086990,17087216,17087223,17087209,17087214,17086768,17086775,17086761,17086766,17086928,17086935,17086921,17086926,17252880,17252887,17252873,17252878,17253104,17253111,17253097,17253102,17252656,17252663,17252649,17252654,17252816,17252823,17252809,17252814,17260048,17260055,17260041,17260046,17260272,17260279,17260265,17260270,17259824,17259831,17259817,17259822,17259984,17259991,17259977,17259982,17245712,17245719,17245705,17245710,17245936,17245943,17245929,17245934,17245488,17245495,17245481,17245486,17245648,17245655,17245641,17245646,17250832,17250839,17250825,17250830,17251056,17251063,17251049,17251054,17250608,17250615,17250601,17250606,17250768,17250775,17250761,17250766,24658448,24658455,24658441,24658446,24658672,24658679,24658665,24658670,24658224,24658231,24658217,24658222,24658384,24658391,24658377,24658382,24665616,24665623,24665609,24665614,24665840,24665847,24665833,24665838,24665392,24665399,24665385,24665390,24665552,24665559,24665545,24665550,24651280,24651287,24651273,24651278,24651504,24651511,24651497,24651502,24651056,24651063,24651049,24651054,24651216,24651223,24651209,24651214,24656400,24656407,24656393,24656398,24656624,24656631,24656617,24656622,24656176,24656183,24656169,24656174,24656336,24656343,24656329,24656334,24887824,24887831,24887817,24887822,24888048,24888055,24888041,24888046,24887600,24887607,24887593,24887598,24887760,24887767,24887753,24887758,24894992,24894999,24894985,24894990,24895216,24895223,24895209,24895214,24894768,24894775,24894761,24894766,24894928,24894935,24894921,24894926,24880656,24880663,24880649,24880654,24880880,24880887,24880873,24880878,24880432,24880439,24880425,24880430,24880592,24880599,24880585,24880590,24885776,24885783,24885769,24885774,24886e3,24886007,24885993,24885998,24885552,24885559,24885545,24885550,24885712,24885719,24885705,24885710,24429072,24429079,24429065,24429070,24429296,24429303,24429289,24429294,24428848,24428855,24428841,24428846,24429008,24429015,24429001,24429006,24436240,24436247,24436233,24436238,24436464,24436471,24436457,24436462,24436016,24436023,24436009,24436014,24436176,24436183,24436169,24436174,24421904,24421911,24421897,24421902,24422128,24422135,24422121,24422126,24421680,24421687,24421673,24421678,24421840,24421847,24421833,24421838,24427024,24427031,24427017,24427022,24427248,24427255,24427241,24427246,24426800,24426807,24426793,24426798,24426960,24426967,24426953,24426958,24592912,24592919,24592905,24592910,24593136,24593143,24593129,24593134,24592688,24592695,24592681,24592686,24592848,24592855,24592841,24592846,24600080,24600087,24600073,24600078,24600304,24600311,24600297,24600302,24599856,24599863,24599849,24599854,24600016,24600023,24600009,24600014,24585744,24585751,24585737,24585742,24585968,24585975,24585961,24585966,24585520,24585527,24585513,24585518,24585680,24585687,24585673,24585678,24590864,24590871,24590857,24590862,24591088,24591095,24591081,24591086,24590640,24590647,24590633,24590638,24590800,24590807,24590793,24590798,9978384,9978391,9978377,9978382,9978608,9978615,9978601,9978606,9978160,9978167,9978153,9978158,9978320,9978327,9978313,9978318,9985552,9985559,9985545,9985550,9985776,9985783,9985769,9985774,9985328,9985335,9985321,9985326,9985488,9985495,9985481,9985486,9971216,9971223,9971209,9971214,9971440,9971447,9971433,9971438,9970992,9970999,9970985,9970990,9971152,9971159,9971145,9971150,9976336,9976343,9976329,9976334,9976560,9976567,9976553,9976558,9976112,9976119,9976105,9976110,9976272,9976279,9976265,9976270,10207760,10207767,10207753,10207758,10207984,10207991,10207977,10207982,10207536,10207543,10207529,10207534,10207696,10207703,10207689,10207694,10214928,10214935,10214921,10214926,10215152,10215159,10215145,10215150,10214704,10214711,10214697,10214702,10214864,10214871,10214857,10214862,10200592,10200599,10200585,10200590,10200816,10200823,10200809,10200814,10200368,10200375,10200361,10200366,10200528,10200535,10200521,10200526,10205712,10205719,10205705,10205710,10205936,10205943,10205929,10205934,10205488,10205495,10205481,10205486,10205648,10205655,10205641,10205646,9749008,9749015,9749001,9749006,9749232,9749239,9749225,9749230,9748784,9748791,9748777,9748782,9748944,9748951,9748937,9748942,9756176,9756183,9756169,9756174,9756400,9756407,9756393,9756398,9755952,9755959,9755945,9755950,9756112,9756119,9756105,9756110,9741840,9741847,9741833,9741838,9742064,9742071,9742057,9742062,9741616,9741623,9741609,9741614,9741776,9741783,9741769,9741774,9746960,9746967,9746953,9746958,9747184,9747191,9747177,9747182,9746736,9746743,9746729,9746734,9746896,9746903,9746889,9746894,9912848,9912855,9912841,9912846,9913072,9913079,9913065,9913070,9912624,9912631,9912617,9912622,9912784,9912791,9912777,9912782,9920016,9920023,9920009,9920014,9920240,9920247,9920233,9920238,9919792,9919799,9919785,9919790,9919952,9919959,9919945,9919950,9905680,9905687,9905673,9905678,9905904,9905911,9905897,9905902,9905456,9905463,9905449,9905454,9905616,9905623,9905609,9905614,9910800,9910807,9910793,9910798,9911024,9911031,9911017,9911022,9910576,9910583,9910569,9910574,9910736,9910743,9910729,9910734,15221264,15221271,15221257,15221262,15221488,15221495,15221481,15221486,15221040,15221047,15221033,15221038,15221200,15221207,15221193,15221198,15228432,15228439,15228425,15228430,15228656,15228663,15228649,15228654,15228208,15228215,15228201,15228206,15228368,15228375,15228361,15228366,15214096,15214103,15214089,15214094,15214320,15214327,15214313,15214318,15213872,15213879,15213865,15213870,15214032,15214039,15214025,15214030,15219216,15219223,15219209,15219214,15219440,15219447,15219433,15219438,15218992,15218999,15218985,15218990,15219152,15219159,15219145,15219150,15450640,15450647,15450633,15450638,15450864,15450871,15450857,15450862,15450416,15450423,15450409,15450414,15450576,15450583,15450569,15450574,15457808,15457815,15457801,15457806,15458032,15458039,15458025,15458030,15457584,15457591,15457577,15457582,15457744,15457751,15457737,15457742,15443472,15443479,15443465,15443470,15443696,15443703,15443689,15443694,15443248,15443255,15443241,15443246,15443408,15443415,15443401,15443406,15448592,15448599,15448585,15448590,15448816,15448823,15448809,15448814,15448368,15448375,15448361,15448366,15448528,15448535,15448521,15448526,14991888,14991895,14991881,14991886,14992112,14992119,14992105,14992110,14991664,14991671,14991657,14991662,14991824,14991831,14991817,14991822,14999056,14999063,14999049,14999054,14999280,14999287,14999273,14999278,14998832,14998839,14998825,14998830,14998992,14998999,14998985,14998990,14984720,14984727,14984713,14984718,14984944,14984951,14984937,14984942,14984496,14984503,14984489,14984494,14984656,14984663,14984649,14984654,14989840,14989847,14989833,14989838,14990064,14990071,14990057,14990062,14989616,14989623,14989609,14989614,14989776,14989783,14989769,14989774,15155728,15155735,15155721,15155726,15155952,15155959,15155945,15155950,15155504,15155511,15155497,15155502,15155664,15155671,15155657,15155662,15162896,15162903,15162889,15162894,15163120,15163127,15163113,15163118,15162672,15162679,15162665,15162670,15162832,15162839,15162825,15162830,15148560,15148567,15148553,15148558,15148784,15148791,15148777,15148782,15148336,15148343,15148329,15148334,15148496,15148503,15148489,15148494,15153680,15153687,15153673,15153678,15153904,15153911,15153897,15153902,15153456,15153463,15153449,15153454,15153616,15153623,15153609]},ARUCO_MIP_36h12:{nBits:36,tau:12,codeList:[56562524317,25770931429,4839161458,68596624564,35931143241,48420814492,29449387539,22088012831,150160643,38290206414,63018100589,7237360708,48463388455,12429895739,32398847912,10690557310,36811505649,20424594438,51348452625,59082132829,4789649285,6074601013,60833300223,17865158156,38878348407,9422290067,52530265596,1112263881,11282798128,31716556182,55939809049,65378188640,53364103696,16135388261,10585857635,18405277539,58620300626,16314326873,45976886702,36730781048,49079839777,48251450950,9367376904,46270871306,45811842918,20579384461,24858916784,45800689157,1885099856,46307169374,30966095476,37785816804,61277293828,48822885856,10217422095,64915480245,43389267094,6254111746,8290563862,37342276841,28460125290,3495333372,6758227551,7209929928,55814160128,56029470330,36738889758,18344320185,58975059075,44171881969,49170624125,3264591167,65657841412,41180650537,42494701445,36108643611,34639993860,28659990498,26930865685,15452591512,7682723690,52184653157,35325736853,15770954845,14355922747,3586151781,12705066820,36172812353,26860166751,55306861815,4458230846,52097670290,14416739556,18680720626,63503185964,21886004944,12308700311,12349350212,17960603545,41482020135,38252944768,36805791540,10164380688,9551813940,38630526064,39745661296,34997908492,4238126902,28053085457,30473796616,4054545961,43846990872,20404992582,8671648998,46543146295,35647704329,17739867588,36459700136,32297088841,21060713596,51319791578,58119572901,9474224e3,14900282644,46136470867,14594576121,19808283810,1010425331,53297363037,24692637543,26359373345,46113281484,15179644549,58533795373,4434812905,20743912811,31920827745,42332552509,64106723953,61987860015,18286833283,49956032501,13203889835,29235312165,36521555341,37903965709,11787234849,57448344684,18958239524,36489129683,17809534842,32896732754,31847577168,41236569844,33564302914,51585414251,39285898823,8882101696,42729360772,251636777,33075363724,27518016937,55852068415,7734342848,40004287547,66652317552,15292841334,14569959493,55326630930,32846929320,5603651436,25389875160,48026662697,918846935,49642306667,3924358743,57089912602,36525866802,19258047537,15798762340,29623485812,13931892113,11469315373,37306662699,61910613086,30606478781,46814571538,4917445926,4439324737,60918689504,47457428851,68021616262,18332513560,51148727658,27928255740,46173761192,40760335900,7855435272,7001299726,61833121153,43896074151,14605260403,62541610373,12393639381,37350739731,66194071346,18666749070,12382112924,1680236413,16493370640,6059486961,16751996745,21543890275,7001355285,27046496066,2804870197,8337874016,45455359079,65272880397,9060569084,60159882672,20975334688,45716885065,60604533827,8739419880,35574477989,42573002072,11905513436,39802521107,35050605614,81139249,55923865609,42972972333,38492698169,54935698999,54512761978,67740646995,41511353392,50981879100,60163858300,20282826672,49415583287,13921455465,4465851981,53900345171,59632123755,19009048020,13643781953,30188444676,20762705568]}};ft.Dictionary=function(i){this.codes={},this.codeList=[],this.tau=0,this._initialize(i)};ft.Dictionary.prototype._initialize=function(i){this.codes={},this.codeList=[],this.tau=0,this.nBits=0,this.markSize=0,this.dicName=i;var e=ft.DICTIONARIES[i];if(!e)throw'The dictionary "'+i+'" is not recognized.';this.nBits=e.nBits,this.markSize=Math.sqrt(e.nBits)+2;for(var t=0;t<e.codeList.length;t++){var n=null;if(typeof e.codeList[t]=="number"&&(n=this._hex2bin(e.codeList[t],e.nBits)),typeof e.codeList[t]=="string"&&(n=this._hex2bin(parseInt(e.codeList[t],16),e.nBits)),Array.isArray(e.codeList[t])&&(n=this._bytes2bin(e.codeList[t],e.nBits)),n===null)throw"Invalid code "+t+" in dictionary "+i+": "+JSON.stringify(e.codeList[t]);if(n.length!=e.nBits)throw"The code "+t+" in dictionary "+i+" is not "+e.nBits+" bits long but "+n.length+": "+n;this.codeList.push(n),this.codes[n]={id:t}}this.tau=e.tau||this._calculateTau()};ft.Dictionary.prototype.find=function(i){var e="",t,n;for(t=0;t<i.length;t++){var r=i[t];for(n=0;n<r.length;n++)e+=r[n]}var a=this.codes[e];if(a)return{id:a.id,distance:0};for(t=0;t<this.codeList.length;t++){var s=this.codeList[t],o=this._hammingDistance(e,s);this._hammingDistance(e,s)<this.tau&&(!a||a.distance>o)&&(a={id:this.codes[s].id,distance:o})}return a};ft.Dictionary.prototype._hex2bin=function(i,e){return i.toString(2).padStart(e,"0")};ft.Dictionary.prototype._bytes2bin=function(i,e){var t="",n;for(n of i)t+=n.toString(2).padStart(t.length+8>e?e-t.length:8,"0");return t};ft.Dictionary.prototype._hammingDistance=function(i,e){if(i.length!=e.length)throw"Hamming distance calculation require inputs of the same length";var t=0,n;for(n=0;n<i.length;n++)i[n]!==e[n]&&(t+=1);return t};ft.Dictionary.prototype._calculateTau=function(){for(var i=Number.MAX_VALUE,e=0;e<this.codeList.length;e++)for(var t=e+1;t<this.codeList.length;t++){var n=this._hammingDistance(this.codeList[e],this.codeList[t]);i=n<i?n:i}return i};ft.Dictionary.prototype.generateSVG=function(i){var e=this.codeList[i];if(e==null)throw'The id "'+i+'" is not valid for the dictionary "'+this.dicName+'". ID must be between 0 and '+(this.codeList.length-1)+" included.";var t=this.markSize-2,n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(t+4)+" "+(t+4)+'">';n+='<rect x="0" y="0" width="'+(t+4)+'" height="'+(t+4)+'" fill="white"/>',n+='<rect x="1" y="1" width="'+(t+2)+'" height="'+(t+2)+'" fill="black"/>';for(var r=0;r<t;r++)for(var a=0;a<t;a++)e[r*t+a]=="1"&&(n+='<rect x="'+(a+2)+'" y="'+(r+2)+'" width="1" height="1" fill="white"/>');return n+="</svg>",n};ft.Marker=function(i,e,t){this.id=i,this.corners=e,this.hammingDistance=t};ft.Detector=function(i){i=i||{},this.grey=new kt.Image,this.thres=new kt.Image,this.homography=new kt.Image,this.binary=[],this.contours=[],this.polys=[],this.candidates=[],i.dictionaryName=i.dictionaryName||"ARUCO_MIP_36h12",this.dictionary=new ft.Dictionary(i.dictionaryName),this.dictionary.tau=i.maxHammingDistance!=null?i.maxHammingDistance:this.dictionary.tau};ft.Detector.prototype.detectImage=function(i,e,t){return this.detect({width:i,height:e,data:t})};ft.Detector.prototype.detectStreamInit=function(i,e,t){this.streamConfig={},this.streamConfig.width=i,this.streamConfig.height=e,this.streamConfig.imageSize=i*e*4,this.streamConfig.index=0,this.streamConfig.imageData=new Uint8ClampedArray(this.streamConfig.imageSize),this.streamConfig.callback=t||function(n,r){}};ft.Detector.prototype.detectStream=function(i){for(var e=0;e<i.length;e++)if(this.streamConfig.imageData[this.streamConfig.index]=i[e],this.streamConfig.index=(this.streamConfig.index+1)%this.streamConfig.imageSize,this.streamConfig.index==0){var t={width:this.streamConfig.width,height:this.streamConfig.height,data:this.streamConfig.imageData},n=this.detect(t);this.streamConfig.callback(t,n)}};ft.Detector.prototype.detectMJPEGStreamInit=function(i,e,t,n){this.mjpeg={decoderFn:n,chunks:[],SOI:[255,216],EOI:[255,217]},this.detectStreamInit(i,e,t)};ft.Detector.prototype.detectMJPEGStream=function(i){var e=i.findIndex(function(s,o,l){return this.mjpeg.EOI[0]==s&&l.length>o+1&&this.mjpeg.EOI[1]==l[o+1]}),t=i.findIndex(function(s,o,l){return this.mjpeg.SOI[0]==s&&l.length>o+1&&this.mjpeg.SOI[1]==l[o+1]});if(e===-1)this.mjpeg.chunks.push(i);else{var n=i.slice(0,e+2);if(n.length&&this.mjpeg.chunks.push(n),this.mjpeg.chunks.length){var r=this.mjpeg.chunks.flat(),a=this.mjpeg.decoderFn(r);this.detectStream(a)}this.mjpeg.chunks=[]}t>-1&&(this.mjpeg.chunks=[],this.mjpeg.chunks.push(i.slice(t)))};ft.Detector.prototype.detect=function(i){return kt.grayscale(i,this.grey),kt.adaptiveThreshold(this.grey,this.thres,2,7),this.contours=kt.findContours(this.thres,this.binary),this.candidates=this.findCandidates(this.contours,i.width*.01,.05,10),this.candidates=this.clockwiseCorners(this.candidates),this.candidates=this.notTooNear(this.candidates,10),this.findMarkers(this.grey,this.candidates,49)};ft.Detector.prototype.findCandidates=function(i,e,t,n){var r=[],a=i.length,s,o,l;for(this.polys=[],l=0;l<a;++l)s=i[l],s.length>=e&&(o=kt.approxPolyDP(s,s.length*t),this.polys.push(o),o.length===4&&kt.isContourConvex(o)&&kt.minEdgeLength(o)>=n&&r.push(o));return r};ft.Detector.prototype.clockwiseCorners=function(i){var e=i.length,t,n,r,a,s,o;for(o=0;o<e;++o)t=i[o][1].x-i[o][0].x,r=i[o][1].y-i[o][0].y,n=i[o][2].x-i[o][0].x,a=i[o][2].y-i[o][0].y,t*a-r*n<0&&(s=i[o][1],i[o][1]=i[o][3],i[o][3]=s);return i};ft.Detector.prototype.notTooNear=function(i,e){var t=[],n=i.length,r,a,s,o,l,c;for(o=0;o<n;++o)for(l=o+1;l<n;++l){for(r=0,c=0;c<4;++c)a=i[o][c].x-i[l][c].x,s=i[o][c].y-i[l][c].y,r+=a*a+s*s;r/4<e*e&&(kt.perimeter(i[o])<kt.perimeter(i[l])?i[o].tooNear=!0:i[l].tooNear=!0)}for(o=0;o<n;++o)i[o].tooNear||t.push(i[o]);return t};ft.Detector.prototype.findMarkers=function(i,e,t){var n=[],r=e.length,a,s,o;for(o=0;o<r;++o)a=e[o],kt.warp(i,this.homography,a,t),kt.threshold(this.homography,this.homography,kt.otsu(this.homography)),s=this.getMarker(this.homography,a),s&&n.push(s);return n};ft.Detector.prototype.getMarker=function(i,e){var t=this.dictionary.markSize,n=i.width/t>>>0,r=n*n>>1,a=[],s=[],o,l,c,h;for(c=0;c<t;++c)for(l=c===0||t-1===c?1:t-1,h=0;h<t;h+=l)if(o={x:h*n,y:c*n,width:n,height:n},kt.countNonZero(i,o)>r)return null;for(c=0;c<t-2;++c)for(a[c]=[],h=0;h<t-2;++h)o={x:(h+1)*n,y:(c+1)*n,width:n,height:n},a[c][h]=kt.countNonZero(i,o)>r?1:0;s[0]=a;var u=null,f=0;for(c=0;c<4;c++){var p=this.dictionary.find(s[c]);if(p&&(u===null||p.distance<u.distance)&&(u=p,f=c,u.distance===0))break;s[c+1]=this.rotate(s[c])}return u?new ft.Marker(u.id,this.rotate2(e,4-f),u.distance):null};ft.Detector.prototype.rotate=function(i){var e=[],t=i.length,n,r;for(n=0;n<t;++n)for(e[n]=[],r=0;r<i[n].length;++r)e[n][r]=i[i[n].length-r-1][n];return e};ft.Detector.prototype.rotate2=function(i,e){var t=[],n=i.length,r;for(r=0;r<n;++r)t[r]=i[(e+r)%n];return t}});var Yt=vh(yh(),1);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jh=0,hc=1,Qh=2;var uc=1,eu=2,Nn=3,$n=0,qt=1,Fn=2,ti=0,Di=1,fc=2,dc=3,pc=4,tu=5,gi=100,nu=101,iu=102,ru=103,su=104,au=200,ou=201,lu=202,cu=203,Ra=204,Ia=205,hu=206,uu=207,fu=208,du=209,pu=210,mu=211,gu=212,xu=213,_u=214,ao=0,oo=1,lo=2,Ui=3,co=4,ho=5,uo=6,fo=7,mc=0,vu=1,yu=2,ni=0,bu=1,Mu=2,Su=3,wu=4,Tu=5,Eu=6,Au=7;var gc=300,Vi=301,Gi=302,po=303,mo=304,Fs=306,Pa=1e3,mi=1001,La=1002,Kt=1003,Cu=1004;var Os=1005;var nn=1006,go=1007;var yi=1008;var Tn=1009,xc=1010,_c=1011,Lr=1012,xo=1013,bi=1014,En=1015,Dr=1016,_o=1017,vo=1018,Ur=1020,vc=35902,yc=35899,bc=1021,Mc=1022,pn=1023,yr=1026,Nr=1027,yo=1028,bo=1029,Sc=1030,Mo=1031;var So=1033,Bs=33776,zs=33777,ks=33778,Vs=33779,wo=35840,To=35841,Eo=35842,Ao=35843,Co=36196,Ro=37492,Io=37496,Po=37808,Lo=37809,Do=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,Bo=37815,zo=37816,ko=37817,Vo=37818,Go=37819,Ho=37820,Wo=37821,Xo=36492,qo=36494,Yo=36495,Zo=36283,Ko=36284,Jo=36285,$o=36286;var is=2300,Da=2301,Ca=2302,Ql=2400,ec=2401,tc=2402;var Ru=3200,Iu=3201;var wc=0,Pu=1,ii="",Dt="srgb",Ni="srgb-linear",rs="linear",ot="srgb";var Li=7680;var nc=519,Lu=512,Du=513,Uu=514,Tc=515,Nu=516,Fu=517,Ou=518,Bu=519,ic=35044;var Ec="300 es",wn=2e3,ss=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,xr=Math.PI/180,br=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function xd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function _d(i,e,t){return i!==e?(t-i)/(e-i):0}function es(i,e,t){return(1-t)*i+t*e}function vd(i,e,t,n){return es(i,e,1-Math.exp(-t*n))}function yd(i,e=1){return e-Math.abs(Ac(i,e*2)-e)}function bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wd(i,e){return i+Math.random()*(e-i)}function Td(i){return i*(.5-Math.random())}function Ed(i){i!==void 0&&(bh=i);let e=bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ad(i){return i*xr}function Cd(i){return i*br}function Rd(i){return(i&i-1)===0&&i!==0}function Id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),f=s((e-n)/2),p=a((n-e)/2),x=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jo={DEG2RAD:xr,RAD2DEG:br,generateUUID:Hi,clamp:$e,euclideanModulo:Ac,mapLinear:xd,inverseLerp:_d,lerp:es,damp:vd,pingpong:yd,smoothstep:bd,smootherstep:Md,randInt:Sd,randFloat:wd,randFloatSpread:Td,seededRandom:Ed,degToRad:Ad,radToDeg:Cd,isPowerOfTwo:Rd,ceilPowerOfTwo:Id,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Ld,normalize:Wt,denormalize:gr},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=a[s+0],p=a[s+1],x=a[s+2],m=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=m;return}if(u!==m||l!==f||c!==p||h!==x){let g=1-o,d=l*f+c*p+h*x+u*m,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,d*_);g=Math.sin(g*S)/b,o=Math.sin(o*S)/b}let v=o*_;if(l=l*g+f*v,c=c*g+p*v,h=h*g+x*v,u=u*g+m*v,g===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=a[s],f=a[s+1],p=a[s+2],x=a[s+3];return e[t]=o*x+h*u+l*p-c*f,e[t+1]=l*x+h*f+c*u-o*p,e[t+2]=c*x+h*p+o*f-l*u,e[t+3]=h*x-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(a/2),f=l(n/2),p=l(r/2),x=l(a/2);switch(s){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=s*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new V,Mh=new Jt,Ke=class i{constructor(e,t,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],m=r[0],g=r[3],d=r[6],_=r[1],y=r[4],v=r[7],b=r[2],S=r[5],E=r[8];return a[0]=s*m+o*_+l*b,a[3]=s*g+o*y+l*S,a[6]=s*d+o*v+l*E,a[1]=c*m+h*_+u*b,a[4]=c*g+h*y+u*S,a[7]=c*d+h*v+u*E,a[2]=f*m+p*_+x*b,a[5]=f*g+p*y+x*S,a[8]=f*d+p*v+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,f=o*l-h*a,p=c*a-s*l,x=t*u+n*f+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=u*m,e[1]=(r*c-h*n)*m,e[2]=(o*n-r*s)*m,e[3]=f*m,e[4]=(h*t-r*l)*m,e[5]=(r*a-o*t)*m,e[6]=p*m,e[7]=(n*l-c*t)*m,e[8]=(s*t-n*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Al.makeScale(e,t)),this}rotate(e){return this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Ke;function Cc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function as(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=as("canvas");return i.style.display="block",i}var Sh={};function Mr(i){i in Sh||(Sh[i]=!0,console.warn(i))}function ku(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var wh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ot&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ot&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ii?rs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:rs,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var nt=Dd();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=as("canvas")),ir.width=e.width,ir.height=e.height;let r=ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Jn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,Sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Cl(r[s].image)):a.push(Cl(r[s]))}else a=Cl(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nd=0,Rl=new V,Xt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,r=mi,a=nn,s=yi,o=pn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Hi(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=gc;Xt.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],m=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,b=(d+1)/2,S=(h+f)/4,E=(u+m)/4,w=(x+g)/4;return y>v&&y>b?y<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(y),r=S/n,a=E/n):v>b?v<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),n=S/r,a=w/r):b<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(b),n=E/a,r=w/a),this.set(n,r,a,t),this}let _=Math.sqrt((g-x)*(g-x)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:n.depth},a=new Xt(r);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},os=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,bn):bn.fromBufferAttribute(a,s),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),na.subVectors(this.max,qr),rr.subVectors(e.a,qr),sr.subVectors(e.b,qr),ar.subVectors(e.c,qr),ci.subVectors(sr,rr),hi.subVectors(ar,sr),Ci.subVectors(rr,ar);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!Il(t,rr,sr,ar,na)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,rr,sr,ar,na))?!1:(ia.crossVectors(ci,hi),t=[ia.x,ia.y,ia.z],Il(t,rr,sr,ar,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new V,new V,new V,new V,new V,new V,new V,new V],bn=new V,ta=new Un,rr=new V,sr=new V,ar=new V,ci=new V,hi=new V,Ci=new V,qr=new V,na=new V,ia=new V,Ri=new V;function Il(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Ri.fromArray(i,a);let o=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fd=new Un,Yr=new V,Pl=new V,Qn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Yr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Pl)),this.expandByPoint(Yr.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xn=new V,Ll=new V,ra=new V,ui=new V,Dl=new V,sa=new V,Ul=new V,ls=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ll.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Ll);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ra),o=ui.dot(this.direction),l=-ui.dot(ra),c=ui.lengthSq(),h=Math.abs(1-s*s),u,f,p,x;if(h>0)if(u=s*l-o,f=s*o-l,x=a*h,u>=0)if(f>=-x)if(f<=x){let m=1/h;u*=m,f*=m,p=u*(u+s*f+2*o)+f*(s*u+f+2*l)+c}else f=a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;else f=-a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-s*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(u=Math.max(0,-(s*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+f*(f+2*l)+c);else f=s>0?-a:a,u=Math.max(0,-(s*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ll).addScaledVector(ra,f),p}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),r=Xn.dot(Xn)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,r,a){Dl.subVectors(t,e),sa.subVectors(n,e),Ul.crossVectors(Dl,sa);let s=this.direction.dot(Ul),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ui.subVectors(this.origin,e);let l=o*this.direction.dot(sa.crossVectors(ui,sa));if(l<0)return null;let c=o*this.direction.dot(Dl.cross(ui));if(c<0||l+c>s)return null;let h=-o*ui.dot(Ul);return h<0?null:this.at(h/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,r,a,s,o,l,c,h,u,f,p,x,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,u,f,p,x,m,g)}set(e,t,n,r,a,s,o,l,c,h,u,f,p,x,m,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=a,d[5]=s,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),a=1/or.setFromMatrixColumn(e,1).length(),s=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let f=s*h,p=s*u,x=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=f-m*c,t[9]=-o*l,t[2]=m-f*c,t[6]=x+p*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,x=c*h,m=c*u;t[0]=f+m*o,t[4]=x*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-x,t[6]=m+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,x=c*h,m=c*u;t[0]=f-m*o,t[4]=-s*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=s*h,t[9]=m-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*h,p=s*u,x=o*h,m=o*u;t[0]=l*h,t[4]=x*c-p,t[8]=f*c+m,t[1]=l*u,t[5]=m*c+f,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,p=s*c,x=o*l,m=o*c;t[0]=l*h,t[4]=m-f*u,t[8]=x*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+x,t[10]=f-m*u}else if(e.order==="XZY"){let f=s*l,p=s*c,x=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+m,t[5]=s*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){let r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),fi.crossVectors(n,en),fi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),fi.crossVectors(n,en)),fi.normalize(),aa.crossVectors(en,fi),r[0]=fi.x,r[4]=aa.x,r[8]=en.x,r[1]=fi.y,r[5]=aa.y,r[9]=en.y,r[2]=fi.z,r[6]=aa.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],m=n[6],g=n[10],d=n[14],_=n[3],y=n[7],v=n[11],b=n[15],S=r[0],E=r[4],w=r[8],M=r[12],T=r[1],A=r[5],C=r[9],I=r[13],L=r[2],R=r[6],U=r[10],z=r[14],B=r[3],G=r[7],J=r[11],$=r[15];return a[0]=s*S+o*T+l*L+c*B,a[4]=s*E+o*A+l*R+c*G,a[8]=s*w+o*C+l*U+c*J,a[12]=s*M+o*I+l*z+c*$,a[1]=h*S+u*T+f*L+p*B,a[5]=h*E+u*A+f*R+p*G,a[9]=h*w+u*C+f*U+p*J,a[13]=h*M+u*I+f*z+p*$,a[2]=x*S+m*T+g*L+d*B,a[6]=x*E+m*A+g*R+d*G,a[10]=x*w+m*C+g*U+d*J,a[14]=x*M+m*I+g*z+d*$,a[3]=_*S+y*T+v*L+b*B,a[7]=_*E+y*A+v*R+b*G,a[11]=_*w+y*C+v*U+b*J,a[15]=_*M+y*I+v*z+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],m=e[7],g=e[11],d=e[15];return x*(+a*l*u-r*c*u-a*o*f+n*c*f+r*o*p-n*l*p)+m*(+t*l*p-t*c*f+a*s*f-r*s*p+r*c*h-a*l*h)+g*(+t*c*u-t*o*p-a*s*u+n*s*p+a*o*h-n*c*h)+d*(-r*o*h-t*l*u+t*o*f+r*s*u-n*s*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],m=e[13],g=e[14],d=e[15],_=u*g*c-m*f*c+m*l*p-o*g*p-u*l*d+o*f*d,y=x*f*c-h*g*c-x*l*p+s*g*p+h*l*d-s*f*d,v=h*m*c-x*u*c+x*o*p-s*m*p-h*o*d+s*u*d,b=x*u*l-h*m*l-x*o*f+s*m*f+h*o*g-s*u*g,S=t*_+n*y+r*v+a*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(m*f*a-u*g*a-m*r*p+n*g*p+u*r*d-n*f*d)*E,e[2]=(o*g*a-m*l*a+m*r*c-n*g*c-o*r*d+n*l*d)*E,e[3]=(u*l*a-o*f*a-u*r*c+n*f*c+o*r*p-n*l*p)*E,e[4]=y*E,e[5]=(h*g*a-x*f*a+x*r*p-t*g*p-h*r*d+t*f*d)*E,e[6]=(x*l*a-s*g*a-x*r*c+t*g*c+s*r*d-t*l*d)*E,e[7]=(s*f*a-h*l*a+h*r*c-t*f*c-s*r*p+t*l*p)*E,e[8]=v*E,e[9]=(x*u*a-h*m*a-x*n*p+t*m*p+h*n*d-t*u*d)*E,e[10]=(s*m*a-x*o*a+x*n*c-t*m*c-s*n*d+t*o*d)*E,e[11]=(h*o*a-s*u*a-h*n*c+t*u*c+s*n*p-t*o*p)*E,e[12]=b*E,e[13]=(h*m*r-x*u*r+x*n*f-t*m*f-h*n*g+t*u*g)*E,e[14]=(x*o*r-s*m*r-x*n*l+t*m*l+s*n*g-t*o*g)*E,e[15]=(s*u*r-h*o*r+h*n*l-t*u*l-s*n*f+t*o*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,f=a*c,p=a*h,x=a*u,m=s*h,g=s*u,d=o*u,_=l*c,y=l*h,v=l*u,b=n.x,S=n.y,E=n.z;return r[0]=(1-(m+d))*b,r[1]=(p+v)*b,r[2]=(x-y)*b,r[3]=0,r[4]=(p-v)*S,r[5]=(1-(f+d))*S,r[6]=(g+_)*S,r[7]=0,r[8]=(x+y)*E,r[9]=(g-_)*E,r[10]=(1-(f+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=or.set(r[0],r[1],r[2]).length(),s=or.set(r[4],r[5],r[6]).length(),o=or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Mn.copy(this);let c=1/a,h=1/s,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=wn,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),x,m;if(l)x=a/(s-a),m=s*a/(s-a);else if(o===wn)x=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===ss)x=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),x,m;if(l)x=1/(s-a),m=s/(s-a);else if(o===wn)x=-2/(s-a),m=-(s+a)/(s-a);else if(o===ss)x=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new V,Mn=new it,Od=new V(0,0,0),Bd=new V(1,1,1),fi=new V,aa=new V,en=new V,Eh=new it,Ah=new Jt,rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zd=0,Ch=new V,lr=new Jt,qn=new it,oa=new V,Zr=new V,kd=new V,Vd=new Jt,Rh=new V(1,0,0),Ih=new V(0,1,0),Ph=new V(0,0,1),Lh={type:"added"},Gd={type:"removed"},cr={type:"childadded",child:null},Nl={type:"childremoved",child:null},wt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new rn,n=new Jt,r=new V(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Ke}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Zr,oa,this.up):qn.lookAt(oa,Zr,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),lr.setFromRotationMatrix(qn),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),f=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new V(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new V,Yn=new V,Fl=new V,Zn=new V,hr=new V,ur=new V,Dh=new V,Ol=new V,Bl=new V,zl=new V,kl=new bt,Vl=new bt,Gl=new bt,Kn=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Sn.subVectors(r,t),Yn.subVectors(n,t),Fl.subVectors(e,t);let s=Sn.dot(Sn),o=Sn.dot(Yn),l=Sn.dot(Fl),c=Yn.dot(Yn),h=Yn.dot(Fl),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,x=(s*h-o*l)*f;return a.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zn.x),l.addScaledVector(s,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return kl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(kl,a.x),s.addScaledVector(Vl,a.y),s.addScaledVector(Gl,a.z),s}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),Yn.subVectors(e,t),Sn.cross(Yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;hr.subVectors(r,n),ur.subVectors(a,n),Ol.subVectors(e,n);let l=hr.dot(Ol),c=ur.dot(Ol);if(l<=0&&c<=0)return t.copy(n);Bl.subVectors(e,r);let h=hr.dot(Bl),u=ur.dot(Bl);if(h>=0&&u<=h)return t.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(hr,s);zl.subVectors(e,a);let p=hr.dot(zl),x=ur.dot(zl);if(x>=0&&p<=x)return t.copy(a);let m=p*c-l*x;if(m<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ur,o);let g=h*x-p*u;if(g<=0&&u-h>=0&&p-x>=0)return Dh.subVectors(a,r),o=(u-h)/(u-h+(p-x)),t.copy(r).addScaledVector(Dh,o);let d=1/(g+m+f);return s=m*d,o=f*d,t.copy(n).addScaledVector(hr,s).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},la={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Ac(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Hl(s,a,e+1/3),this.g=Hl(s,a,e),this.b=Hl(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=Vu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return nt.workingToColorSpace(Ft.copy(this),e),Math.round($e(Ft.r*255,0,255))*65536+Math.round($e(Ft.g*255,0,255))*256+Math.round($e(Ft.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,r=Ft.g,a=Ft.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Dt){nt.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,r=Ft.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(la);let n=es(di.h,la.h,t),r=es(di.s,la.s,t),a=es(di.l,la.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Qe;Qe.NAMES=Vu;var Hd=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Di,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ia,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new V,ca=new Le,Wd=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var hs=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var us=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xd=0,un=new it,Wl=new wt,fr=new V,tn=new Un,Kr=new Un,Ct=new V,Rt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?us:hs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Ke().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(tn.min,Kr.min),tn.expandByPoint(Ct),Ct.addVectors(tn.max,Kr.max),tn.expandByPoint(Ct)):(tn.expandByPoint(Kr.min),tn.expandByPoint(Kr.max))}tn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Ct.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Ct));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ct.fromBufferAttribute(o,c),l&&(fr.fromBufferAttribute(e,c),Ct.add(fr)),r=Math.max(r,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new V,l[w]=new V;let c=new V,h=new V,u=new V,f=new Le,p=new Le,x=new Le,m=new V,g=new V;function d(w,M,T){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,T),f.fromBufferAttribute(a,w),p.fromBufferAttribute(a,M),x.fromBufferAttribute(a,T),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(A),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(A),o[w].add(m),o[M].add(m),o[T].add(m),l[w].add(g),l[M].add(g),l[T].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,M=_.length;w<M;++w){let T=_[w],A=T.start,C=T.count;for(let I=A,L=A+C;I<L;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new V,v=new V,b=new V,S=new V;function E(w){b.fromBufferAttribute(r,w),S.copy(b);let M=o[w];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(S,M);let A=v.dot(l[w])<0?-1:1;s.setXYZW(w,y.x,y.y,y.z,A)}for(let w=0,M=_.length;w<M;++w){let T=_[w],A=T.start,C=T.count;for(let I=A,L=A+C;I<L;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new V,a=new V,s=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new it,Ii=new ls,ha=new Qn,Nh=new V,ua=new V,fa=new V,da=new V,Xl=new V,pa=new V,Fh=new V,ma=new V,It=class extends wt{constructor(e=new Rt,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){pa.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(Xl.fromBufferAttribute(u,e),s?pa.addScaledVector(Xl,h):pa.addScaledVector(Xl.sub(t),h))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(a),Ii.copy(e.ray).recast(e.near),!(ha.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(ha,Nh)===null||Ii.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Uh.copy(a).invert(),Ii.copy(e.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,m=f.length;x<m;x++){let g=f[x],d=s[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let S=o.getX(v),E=o.getX(v+1),w=o.getX(v+2);r=ga(this,d,e,n,c,h,u,S,E,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let g=x,d=m;g<d;g+=3){let _=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);r=ga(this,s,e,n,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,m=f.length;x<m;x++){let g=f[x],d=s[g.materialIndex],_=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let S=v,E=v+1,w=v+2;r=ga(this,d,e,n,c,h,u,S,E,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let g=x,d=m;g<d;g+=3){let _=g,y=g+1,v=g+2;r=ga(this,s,e,n,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function qd(i,e,t,n,r,a,s,o){let l;if(e.side===qt?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,e.side===$n,o),l===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,ua),i.getVertexPosition(l,fa),i.getVertexPosition(c,da);let h=qd(i,e,t,n,ua,fa,da,Fh);if(h){let u=new V;Kn.getBarycoord(Fh,ua,fa,da,u),r&&(h.uv=Kn.getInterpolatedAttribute(r,o,l,c,u,new Le)),a&&(h.uv1=Kn.getInterpolatedAttribute(a,o,l,c,u,new Le)),s&&(h.normal=Kn.getInterpolatedAttribute(s,o,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};Kn.getNormal(ua,fa,da,f.normal),h.face=f,h.barycoord=u}return h}var fn=class i extends Rt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,s,a,0),x("z","y","x",1,-1,n,t,-e,s,a,1),x("x","z","y",1,1,e,n,t,r,s,2),x("x","z","y",1,-1,e,n,-t,r,s,3),x("x","y","z",1,-1,e,t,n,r,a,4),x("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function x(m,g,d,_,y,v,b,S,E,w,M){let T=v/E,A=b/w,C=v/2,I=b/2,L=S/2,R=E+1,U=w+1,z=0,B=0,G=new V;for(let J=0;J<U;J++){let $=J*A-I;for(let te=0;te<R;te++){let K=te*T-C;G[m]=K*_,G[g]=$*y,G[d]=L,c.push(G.x,G.y,G.z),G[m]=0,G[g]=0,G[d]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(te/E),u.push(1-J/w),z+=1}}for(let J=0;J<w;J++)for(let $=0;$<E;$++){let te=f+$+R*J,K=f+$+R*(J+1),Z=f+($+1)+R*(J+1),re=f+($+1)+R*J;l.push(te,K,re),l.push(K,Z,re),B+=6}o.addGroup(p,B,M),p+=B,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let r in n)e[r]=n[r]}return e}function Yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Gu={clone:Wi,merge:zt},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fs=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new V,Oh=new Le,Bh=new Le,Ot=class extends fs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dr=-90,pr=1,Oa=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(dr,pr,e,t);r.layers=this.layers,this.add(r);let a=new Ot(dr,pr,e,t);a.layers=this.layers,this.add(a);let s=new Ot(dr,pr,e,t);s.layers=this.layers,this.add(s);let o=new Ot(dr,pr,e,t);o.layers=this.layers,this.add(o);let l=new Ot(dr,pr,e,t);l.layers=this.layers,this.add(l);let c=new Ot(dr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ds=class extends Xt{constructor(e=[],t=Vi,n,r,a,s,o,l,c,h){super(e,t,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ds(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),a=new sn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:ti});a.uniforms.tEquirect.value=t;let s=new It(r,a),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=nn),new Oa(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},Ln=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jd={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),d=this._getHandJoint(c,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ps=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Tr=class extends Xt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=Kt,h=Kt,u,f){super(null,s,o,l,c,h,r,a,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new it,zh=new it,xa=[],kh=new Un,$d=new it,Jr=new It,$r=new Qn,ms=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),kh.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),$r.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,mr),zh.multiplyMatrices(n,mr),Jr.matrixWorld=zh,Jr.raycast(e,xa);for(let s=0,o=xa.length;s<o;s++){let l=xa[s];l.instanceId=a,l.object=this,t.push(l)}xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(r*this.count),r,this.count,yo,En));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ql=new V,jd=new V,Qd=new Ke,Pn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ql.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qd.getNormalMatrix(e),r=this.coplanarPoint(ql).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new Qn,ep=new Le(.5,.5),_a=new V,Er=class{constructor(e=new Pn,t=new Pn,n=new Pn,r=new Pn,a=new Pn,s=new Pn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],f=a[6],p=a[7],x=a[8],m=a[9],g=a[10],d=a[11],_=a[12],y=a[13],v=a[14],b=a[15];if(r[0].setComponents(c-s,p-h,d-x,b-_).normalize(),r[1].setComponents(c+s,p+h,d+x,b+_).normalize(),r[2].setComponents(c+o,p+u,d+m,b+y).normalize(),r[3].setComponents(c-o,p-u,d-m,b-y).normalize(),n)r[4].setComponents(l,f,g,v).normalize(),r[5].setComponents(c-l,p-f,d-g,b-v).normalize();else if(r[4].setComponents(c-l,p-f,d-g,b-v).normalize(),t===wn)r[5].setComponents(c+l,p+f,d+g,b+v).normalize();else if(t===ss)r[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let t=ep.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_a.x=r.normal.x>0?e.max.x:e.min.x,_a.y=r.normal.y>0?e.max.y:e.min.y,_a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new V,ka=new V,Vh=new it,jr=new ls,va=new Qn,Yl=new V,Gh=new V,Va=class extends wt{constructor(e=new Rt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)za.fromBufferAttribute(t,r-1),ka.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=za.distanceTo(ka);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),va.radius+=a,e.ray.intersectsSphere(va)===!1)return;Vh.copy(r).invert(),jr.copy(e.ray).applyMatrix4(Vh);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,s.start),x=Math.min(h.count,s.start+s.count);for(let m=p,g=x-1;m<g;m+=c){let d=h.getX(m),_=h.getX(m+1),y=ya(this,e,jr,l,d,_,m);y&&t.push(y)}if(this.isLineLoop){let m=h.getX(x-1),g=h.getX(p),d=ya(this,e,jr,l,m,g,x-1);d&&t.push(d)}}else{let p=Math.max(0,s.start),x=Math.min(f.count,s.start+s.count);for(let m=p,g=x-1;m<g;m+=c){let d=ya(this,e,jr,l,m,m+1,m);d&&t.push(d)}if(this.isLineLoop){let m=ya(this,e,jr,l,x-1,p,x-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function ya(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,r),ka.fromBufferAttribute(o,a),t.distanceSqToSegment(za,ka,Yl,Gh)>n)return;Yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yl);if(!(c<e.near||c>e.far))return{distance:c,point:Gh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Hh=new V,Wh=new V,gs=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Hh.fromBufferAttribute(t,r),Wh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Hh.distanceTo(Wh);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oi=class extends Xt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xs=class extends Xt{constructor(e,t,n=bi,r,a,s,o=Kt,l=Kt,c,h=yr,u=1){if(h!==yr&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_s=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Cr=class i extends Rt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new V,h=new Le;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vs=class i extends Rt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],p=[],x=0,m=[],g=n/2,d=0;_(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function _(){let v=new V,b=new V,S=0,E=(t-e)/n;for(let w=0;w<=a;w++){let M=[],T=w/a,A=T*(t-e)+e;for(let C=0;C<=r;C++){let I=C/r,L=I*l+o,R=Math.sin(L),U=Math.cos(L);b.x=A*R,b.y=-T*n+g,b.z=A*U,u.push(b.x,b.y,b.z),v.set(R,E,U).normalize(),f.push(v.x,v.y,v.z),p.push(I,1-T),M.push(x++)}m.push(M)}for(let w=0;w<r;w++)for(let M=0;M<a;M++){let T=m[M][w],A=m[M+1][w],C=m[M+1][w+1],I=m[M][w+1];(e>0||M!==0)&&(h.push(T,A,I),S+=3),(t>0||M!==a-1)&&(h.push(A,C,I),S+=3)}c.addGroup(d,S,0),d+=S}function y(v){let b=x,S=new Le,E=new V,w=0,M=v===!0?e:t,T=v===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),x++;let A=x;for(let C=0;C<=r;C++){let L=C/r*l+o,R=Math.cos(L),U=Math.sin(L);E.x=M*U,E.y=g*T,E.z=M*R,u.push(E.x,E.y,E.z),f.push(0,T,0),S.x=R*.5+.5,S.y=U*.5*T+.5,p.push(S.x,S.y),x++}for(let C=0;C<r;C++){let I=b+C,L=A+C;v===!0?h.push(L,L+1,I):h.push(L+1,L,I),w+=3}c.addGroup(d,w,v===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ba=new V,Ma=new V,Zl=new V,Sa=new Kn,ys=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(xr*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let x=0;x<l;x+=3){s?(c[0]=s.getX(x),c[1]=s.getX(x+1),c[2]=s.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:m,b:g,c:d}=Sa;if(m.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),Sa.getNormal(Zl),u[0]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=u[_],b=u[y],S=Sa[h[_]],E=Sa[h[y]],w=`${v}_${b}`,M=`${b}_${v}`;M in f&&f[M]?(Zl.dot(f[M].normal)<=a&&(p.push(S.x,S.y,S.z),p.push(E.x,E.y,E.z)),f[M]=null):w in f||(f[w]={index0:c[_],index1:c[y],normal:Zl.clone()})}}for(let x in f)if(f[x]){let{index0:m,index1:g}=f[x];ba.fromBufferAttribute(o,m),Ma.fromBufferAttribute(o,g),p.push(ba.x,ba.y,ba.z),p.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new lt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;t?s=t:s=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);let h=n[r],f=n[r+1]-h,p=(s-h)/f;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Le:new V);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],a=[],s=[],o=new V,l=new it;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new V)}a[0]=new V,s[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos($e(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,x))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos($e(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let x=1;x<=e;x++)a[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),s[x].crossVectors(r[x],a[x])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends an{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ga=class extends Rr{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let f=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;f*=h,p*=h,r(s,o,f,p)},calc:function(a){let s=a*a,o=s*a;return i+e*a+t*s+n*o}}}var wa=new V,Kl=new Ic,Jl=new Ic,$l=new Ic,Ha=class extends an{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%a]:(wa.subVectors(r[0],r[1]).add(r[0]),c=wa);let u=r[o%a],f=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(wa.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);m<1e-4&&(m=1),x<1e-4&&(x=m),g<1e-4&&(g=m),Kl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,m,g),Jl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,m,g),$l.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,m,g)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Jl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),$l.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Kl.calc(l),Jl.calc(l),$l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xh(i,e,t,n,r){let a=(n-e)*.5,s=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+s)*l+(-3*t+3*n-2*a-s)*o+a*i+t}function tp(i,e){let t=1-i;return t*t*e}function np(i,e){return 2*(1-i)*i*e}function ip(i,e){return i*i*e}function ts(i,e,t,n){return tp(i,e)+np(i,t)+ip(i,n)}function rp(i,e){let t=1-i;return t*t*t*e}function sp(i,e){let t=1-i;return 3*t*t*i*e}function ap(i,e){return 3*(1-i)*i*i*e}function op(i,e){return i*i*i*e}function ns(i,e,t,n,r){return rp(i,e)+sp(i,t)+ap(i,n)+op(i,r)}var bs=class extends an{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ns(e,r.x,a.x,s.x,o.x),ns(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends an{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ns(e,r.x,a.x,s.x,o.x),ns(e,r.y,a.y,s.y,o.y),ns(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends an{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends an{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends an{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ts(e,r.x,a.x,s.x),ts(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends an{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ts(e,r.x,a.x,s.x),ts(e,r.y,a.y,s.y),ts(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends an{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Xh(o,l.x,c.x,h.x,u.x),Xh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Ha,CubicBezierCurve:bs,CubicBezierCurve3:Wa,EllipseCurve:Rr,LineCurve:Ms,LineCurve3:Xa,QuadraticBezierCurve:Ss,QuadraticBezierCurve3:qa,SplineCurve:ws}),Ya=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new qh[r.type]().fromJSON(r))}return this}},Bi=class extends Ya{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ms(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Ss(this.currentPoint.clone(),new Le(e,t),new Le(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new bs(this.currentPoint.clone(),new Le(e,t),new Le(n,r),new Le(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new Rr(e,t,n,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ir=class extends Bi{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Bi().fromJSON(r))}return this}};function lp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Hu(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=dp(i,e,a,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let p=i[f],x=i[f+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ts(a,s,t,o,l,c,0),s}function Hu(i,e,t,n,r){let a;if(r===wp(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Yh(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Yh(s/n|0,i[s],i[s+1],a);return a&&Pr(a,a.next)&&(As(a),a=a.next),a}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||yt(t.prev,t,t.next)===0)){if(As(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ts(i,e,t,n,r,a,s){if(!i)return;!s&&a&&_p(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?hp(i,n,r,a):cp(i)){e.push(l.i,i.i,c.i),As(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=up(zi(i),e),Ts(i,e,t,n,r,a,2)):s===2&&fp(i,e,t,n,r,a):Ts(zi(i),e,t,n,r,a,1);break}}}function cp(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,a,s),u=Math.min(o,l,c),f=Math.max(r,a,s),p=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&Qr(r,o,a,l,s,c,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function hp(i,e,t,n){let r=i.prev,a=i,s=i.next;if(yt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,f=s.y,p=Math.min(o,l,c),x=Math.min(h,u,f),m=Math.max(o,l,c),g=Math.max(h,u,f),d=rc(p,x,e,t,n),_=rc(m,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=d&&v&&v.z<=_;){if(y.x>=p&&y.x<=m&&y.y>=x&&y.y<=g&&y!==r&&y!==s&&Qr(o,h,l,u,c,f,y.x,y.y)&&yt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=m&&v.y>=x&&v.y<=g&&v!==r&&v!==s&&Qr(o,h,l,u,c,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=m&&y.y>=x&&y.y<=g&&y!==r&&y!==s&&Qr(o,h,l,u,c,f,y.x,y.y)&&yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=m&&v.y>=x&&v.y<=g&&v!==r&&v!==s&&Qr(o,h,l,u,c,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function up(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Pr(n,r)&&Xu(n,t,t.next,r)&&Es(n,r)&&Es(r,n)&&(e.push(n.i,t.i,r.i),As(t),As(t.next),t=i=r),t=t.next}while(t!==i);return zi(t)}function fp(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&bp(s,o)){let l=qu(s,o);s=zi(s,s.next),l=zi(l,l.next),Ts(s,e,t,n,r,a,0),Ts(l,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function dp(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*n,l=a<s-1?e[a+1]*n:i.length,c=Hu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(yp(c))}r.sort(pp);for(let a=0;a<r.length;a++)t=mp(r[a],t);return t}function pp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function mp(i,e){let t=gp(i,e);if(!t)return e;let n=qu(t,i);return zi(n,n.next),zi(t,t.next)}function gp(i,e){let t=e,n=i.x,r=i.y,a=-1/0,s;if(Pr(i,t))return t;do{if(Pr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,s=t.x<t.next.x?t:t.next,u===n))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Wu(r<c?n:a,r,l,c,r<c?a:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Es(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&xp(s,t)))&&(s=t,h=u)}t=t.next}while(t!==o);return s}function xp(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function _p(i,e,t,n){let r=i;do r.z===0&&(r.z=rc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,vp(r)}function vp(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function rc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wu(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Qr(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&Wu(i,e,t,n,r,a,s,o)}function bp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mp(i,e)&&(Es(i,e)&&Es(e,i)&&Sp(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Pr(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pr(i,e){return i.x===e.x&&i.y===e.y}function Xu(i,e,t,n){let r=Ea(yt(i,e,t)),a=Ea(yt(i,e,n)),s=Ea(yt(t,n,i)),o=Ea(yt(t,n,e));return!!(r!==a&&s!==o||r===0&&Ta(i,t,e)||a===0&&Ta(i,n,e)||s===0&&Ta(t,i,n)||o===0&&Ta(t,e,n))}function Ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function Mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Es(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Sp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qu(i,e){let t=sc(i.i,i.x,i.y),n=sc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Yh(i,e,t,n){let r=sc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var ac=class{static triangulate(e,t,n=2){return lp(e,t,n)}},vr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Zh(e),Kh(n,e);let s=e.length;t.forEach(Zh);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Kh(n,t[l]);let o=ac.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Zh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Kh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dn=class i extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,f=t/l,p=[],x=[],m=[],g=[];for(let d=0;d<h;d++){let _=d*f-s;for(let y=0;y<c;y++){let v=y*u-a;x.push(v,-_,0),m.push(0,0,1),g.push(y/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let y=_+c*d,v=_+c*(d+1),b=_+1+c*(d+1),S=_+1+c*d;p.push(y,v,S),p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cs=class i extends Rt{constructor(e=new Ir([new Le(0,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(s,2));function c(h){let u=r.length/3,f=h.extractPoints(t),p=f.shape,x=f.holes;vr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=x.length;g<d;g++){let _=x[g];vr.isClockWise(_)===!0&&(x[g]=_.reverse())}let m=vr.triangulateShape(p,x);for(let g=0,d=x.length;g<d;g++){let _=x[g];p=p.concat(_)}for(let g=0,d=p.length;g<d;g++){let _=p[g];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let g=0,d=m.length;g<d;g++){let _=m[g],y=_[0]+u,v=_[1]+u,b=_[2]+u;n.push(y,v,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tp(t,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function Tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Rs=class i extends Rt{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new V,u=new V,f=new V;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){let m=x/r*a,g=p/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(m),u.y=(e+t*Math.cos(g))*Math.sin(m),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){let m=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,d=(r+1)*(p-1)+x,_=(r+1)*p+x;s.push(m,g,_),s.push(g,d,_)}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Is=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Za=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ja=class extends ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case ec:a=e,o=2*t-n;break;case tc:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:s=e,l=2*n-t;break;case tc:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),m=x*x,g=m*x,d=-f*g+2*f*m-f*x,_=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*x+1,y=(-1-p)*g+(1.5+p)*m+.5*x,v=p*g-p*m;for(let b=0;b!==o;++b)a[b]=d*s[h+b]+_*s[c+b]+y*s[l+b]+v*s[u+b];return a}},$a=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==o;++f)a[f]=s[c+f]*u+s[l+f]*h;return a}},ja=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Ep(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ca,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let m=t[u+x];if(m!==t[f+x]||m!==t[p+x]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,f=s*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Da;var _i=class extends on{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=is;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends on{constructor(e,t,n,r){super(e,t,n,r)}};Qa.prototype.ValueTypeName="color";var eo=class extends on{constructor(e,t,n,r){super(e,t,n,r)}};eo.prototype.ValueTypeName="number";var to=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Jt.slerpFlat(a,0,s,c-o,s,c,l);return a}},Ps=class extends on{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends on{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=is;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends on{constructor(e,t,n,r){super(e,t,n,r)}};no.prototype.ValueTypeName="vector";var io=class{constructor(e,t,n){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yu=new io,ro=class{constructor(e){this.manager=e!==void 0?e:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ds=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new it,Jh=new V,$h=new V,oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),$h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($h),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Us=class extends fs{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lc=class extends oc{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new lc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var so=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Pc="\\[\\]\\.:\\/",Ap=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",Cp="[^"+Pc.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Ip=/(WCOD+)?/.source.replace("WCOD",Cp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Dp=new RegExp("^"+Rp+Ip+Pp+Lp+"$"),Up=["material","materials","bones","map"],cc=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Dp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Up.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=cc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);function Dc(i,e,t,n){let r=Np(n);switch(t){case bc:return i*e;case yo:return i*e/r.components*r.byteLength;case bo:return i*e/r.components*r.byteLength;case Sc:return i*e*2/r.components*r.byteLength;case Mo:return i*e*2/r.components*r.byteLength;case Mc:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case So:return i*e*4/r.components*r.byteLength;case Bs:case zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ks:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(i){switch(i){case Tn:case xc:return{byteLength:1,components:1};case Lr:case _c:case Dr:return{byteLength:2,components:1};case _o:case vo:return{byteLength:2,components:4};case bi:case xo:case En:return{byteLength:4,components:1};case vc:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _f(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p0=`vec3 transformedNormal = objectNormal;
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
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,V0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Hp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:qp,alphatest_fragment:Yp,alphatest_pars_fragment:Zp,aomap_fragment:Kp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:jp,begin_vertex:Qp,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:f0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:p0,displacementmap_pars_vertex:m0,displacementmap_vertex:g0,emissivemap_fragment:x0,emissivemap_pars_fragment:_0,colorspace_fragment:v0,colorspace_pars_fragment:y0,envmap_fragment:b0,envmap_common_pars_fragment:M0,envmap_pars_fragment:S0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:N0,envmap_vertex:T0,fog_vertex:E0,fog_pars_vertex:A0,fog_fragment:C0,fog_pars_fragment:R0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:P0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:F0,lights_toon_pars_fragment:O0,lights_phong_fragment:B0,lights_phong_pars_fragment:z0,lights_physical_fragment:k0,lights_physical_pars_fragment:V0,lights_fragment_begin:G0,lights_fragment_maps:H0,lights_fragment_end:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:K0,map_pars_fragment:J0,map_particle_fragment:$0,map_particle_pars_fragment:j0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:rm,morphtarget_vertex:sm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:ym,dithering_pars_fragment:bm,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Em,shadowmask_pars_fragment:Am,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Im,skinnormal_vertex:Pm,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Nm,transmission_fragment:Fm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:zm,uv_vertex:km,worldpos_vertex:Vm,background_vert:Gm,background_frag:Hm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:Ym,depth_vert:Zm,depth_frag:Km,distanceRGBA_vert:Jm,distanceRGBA_frag:$m,equirect_vert:jm,equirect_frag:Qm,linedashed_vert:eg,linedashed_frag:tg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:rg,meshlambert_frag:sg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:fg,meshphysical_frag:dg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:xg,shadow_vert:_g,shadow_frag:vg,sprite_vert:yg,sprite_frag:bg},Me={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},On={basic:{uniforms:zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:zt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:zt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:zt([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:zt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:zt([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:zt([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:zt([Me.common,Me.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:zt([Me.lights,Me.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Qo={r:0,b:0,g:0},Xi=new rn,Mg=new it;function Sg(i,e,t,n,r,a,s){let o=new Qe(0),l=a===!0?0:1,c,h,u=null,f=0,p=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function m(y){let v=!1,b=x(y);b===null?d(o,l):b&&b.isColor&&(d(b,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let b=x(v);b&&(b.isCubeTexture||b.mapping===Fs)?(h===void 0&&(h=new It(new fn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Wi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Xi)),h.material.toneMapped=nt.getTransfer(b.colorSpace)!==ot,(u!==b||f!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new It(new dn(2,2),new sn({name:"BackgroundMaterial",uniforms:Wi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(b.colorSpace)!==ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(Qo,Rc(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,v,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:m,addToRenderList:g,dispose:_}}function wg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),a=r,s=!1;function o(T,A,C,I,L){let R=!1,U=u(I,C,A);a!==U&&(a=U,c(a.object)),R=p(T,I,C,L),R&&x(T,I,C,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(R||s)&&(s=!1,v(T,A,C,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,A,C){let I=C.wireframe===!0,L=n[T.id];L===void 0&&(L={},n[T.id]=L);let R=L[A.id];R===void 0&&(R={},L[A.id]=R);let U=R[I];return U===void 0&&(U=f(l()),R[I]=U),U}function f(T){let A=[],C=[],I=[];for(let L=0;L<t;L++)A[L]=0,C[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:I,object:T,attributes:{},index:null}}function p(T,A,C,I){let L=a.attributes,R=A.attributes,U=0,z=C.getAttributes();for(let B in z)if(z[B].location>=0){let J=L[B],$=R[B];if($===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;U++}return a.attributesNum!==U||a.index!==I}function x(T,A,C,I){let L={},R=A.attributes,U=0,z=C.getAttributes();for(let B in z)if(z[B].location>=0){let J=R[B];J===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),L[B]=$,U++}a.attributes=L,a.attributesNum=U,a.index=I}function m(){let T=a.newAttributes;for(let A=0,C=T.length;A<C;A++)T[A]=0}function g(T){d(T,0)}function d(T,A){let C=a.newAttributes,I=a.enabledAttributes,L=a.attributeDivisors;C[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),L[T]!==A&&(i.vertexAttribDivisor(T,A),L[T]=A)}function _(){let T=a.newAttributes,A=a.enabledAttributes;for(let C=0,I=A.length;C<I;C++)A[C]!==T[C]&&(i.disableVertexAttribArray(C),A[C]=0)}function y(T,A,C,I,L,R,U){U===!0?i.vertexAttribIPointer(T,A,C,L,R):i.vertexAttribPointer(T,A,C,I,L,R)}function v(T,A,C,I){m();let L=I.attributes,R=C.getAttributes(),U=A.defaultAttributeValues;for(let z in R){let B=R[z];if(B.location>=0){let G=L[z];if(G===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(G=T.instanceColor)),G!==void 0){let J=G.normalized,$=G.itemSize,te=e.get(G);if(te===void 0)continue;let K=te.buffer,Z=te.type,re=te.bytesPerElement,Y=Z===i.INT||Z===i.UNSIGNED_INT||G.gpuType===xo;if(G.isInterleavedBufferAttribute){let q=G.data,le=q.stride,se=G.offset;if(q.isInstancedInterleavedBuffer){for(let he=0;he<B.locationSize;he++)d(B.location+he,q.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<B.locationSize;he++)g(B.location+he);i.bindBuffer(i.ARRAY_BUFFER,K);for(let he=0;he<B.locationSize;he++)y(B.location+he,$/B.locationSize,Z,J,le*re,(se+$/B.locationSize*he)*re,Y)}else{if(G.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)d(B.location+q,G.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let q=0;q<B.locationSize;q++)g(B.location+q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let q=0;q<B.locationSize;q++)y(B.location+q,$/B.locationSize,Z,J,$*re,$/B.locationSize*q*re,Y)}}else if(U!==void 0){let J=U[z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}_()}function b(){w();for(let T in n){let A=n[T];for(let C in A){let I=A[C];for(let L in I)h(I[L].object),delete I[L];delete A[C]}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let A=n[T.id];for(let C in A){let I=A[C];for(let L in I)h(I[L].object),delete I[L];delete A[C]}delete n[T.id]}function E(T){for(let A in n){let C=n[A];if(C[T.id]===void 0)continue;let I=C[T.id];for(let L in I)h(I[L].object),delete I[L];delete C[T.id]}}function w(){M(),s=!0,a!==r&&(a=r,c(a.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function Tg(i,e,t){let n;function r(c){n=c}function a(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function s(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)s(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let m=0;m<u;m++)x+=h[m]*f[m];t.update(x,n,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Eg(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(E){return!(E!==pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let w=E===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Tn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==En&&!w)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function Ag(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Pn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||r;return r=f,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!r||x===null||x.length===0||a&&!g)a?h(null):c();else{let _=a?0:n,y=_*4,v=d.clippingState||null;l.value=v,v=h(x,f,y,p);for(let b=0;b!==y;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,x){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=l.value,x!==!0||g===null){let d=p+m*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,v=p;y!==m;++y,v+=4)s.copy(u[y]).applyMatrix4(_,o),s.normal.toArray(g,v),g[v+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function Cg(i){let e=new WeakMap;function t(s,o){return o===po?s.mapping=Vi:o===mo&&(s.mapping=Gi),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===po||o===mo)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Ba(l.height);return c.fromEquirectangularTexture(i,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var Or=4,Zu=[.125,.215,.35,.446,.526,.582],Zi=20,Uc=new Us,Ku=new Qe,Nc=null,Fc=0,Oc=0,Bc=!1,Yi=(1+Math.sqrt(5))/2,Fr=1/Yi,Ju=[new V(-Yi,Fr,0),new V(Yi,Fr,0),new V(-Fr,0,Yi),new V(Fr,0,Yi),new V(0,Yi,-Fr),new V(0,Yi,Fr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Rg=new V,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=Rg}=a;Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nc,Fc,Oc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Dr,format:pn,colorSpace:Ni,depthBuffer:!1},r=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(a)),this._blurMaterial=Pg(a,e,t)}return r}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,r,a){let l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Ku),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let m=new Fi({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new It(new fn,m),d=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,d=!0):(m.color.copy(Ku),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[y],a.y,a.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[y],a.z)):(l.up.set(0,c[y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[y]));let b=this._cubeSize;el(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),d&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Vi||e.mapping===Gi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new It(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,Uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ju[(r-a-1)%Ju.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Zi-1),m=a/x,g=isFinite(a)?1+Math.floor(h*m):Zi;g>Zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);let d=[],_=0;for(let E=0;E<Zi;++E){let w=E/m,M=Math.exp(-w*w/2);d.push(M),E===0?_+=M:E<g&&(_+=2*M)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-n;let v=this._sizeLods[r],b=3*v*(r>y-Or?r-y+Or:0),S=4*(this._cubeSize-v);el(t,b,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Uc)}};function Ig(i){let e=[],t=[],n=[],r=i,a=i-Or+1+Zu.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let l=1/o;s>i-Or?l=Zu[s-i+Or-1]:s===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,m=3,g=2,d=1,_=new Float32Array(m*x*p),y=new Float32Array(g*x*p),v=new Float32Array(d*x*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,w=S>2?0:-1,M=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];_.set(M,m*x*S),y.set(f,g*x*S);let T=[S,S,S,S,S,S];v.set(T,d*x*S)}let b=new Rt;b.setAttribute("position",new Bt(_,m)),b.setAttribute("uv",new Bt(y,g)),b.setAttribute("faceIndex",new Bt(v,d)),e.push(b),r>Or&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Pg(i,e,t){let n=new Float32Array(Zi),r=new V(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function ju(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Qu(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Lg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===po||l===mo,h=l===Vi||l===Gi;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new nl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new nl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function Dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ug(i,e,t,n){let r={},a=new WeakMap;function s(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",s),delete r[f.id];let p=a.get(f);p&&(e.remove(p),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,x=u.attributes.position,m=0;if(p!==null){let _=p.array;m=p.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],E=_[y+2];f.push(b,S,S,E,E,b)}}else if(x!==void 0){let _=x.array;m=x.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,E=y+2;f.push(b,S,S,E,E,b)}}else return;let g=new(Cc(f)?us:hs)(f,1);g.version=m;let d=a.get(u);d&&e.remove(d),a.set(u,g)}function h(u){let f=a.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ng(i,e,t){let n;function r(f){n=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,p){i.drawElements(n,p,a,f*s),t.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,a,f*s,x),t.update(p,n,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,f,0,x);let g=0;for(let d=0;d<x;d++)g+=p[d];t.update(g,n,1)}function u(f,p,x,m){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/s,p[d],m[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,a,f,0,m,0,x);let d=0;for(let _=0;_<x;_++)d+=p[_]*m[_];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Og(i,e,t){let n=new WeakMap,r=new bt;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*u),E=new os(S,v,b,u);E.type=En,E.needsUpdate=!0;let w=y*4;for(let T=0;T<u;T++){let A=g[T],C=d[T],I=_[T],L=v*b*4*T;for(let R=0;R<A.count;R++){let U=R*w;p===!0&&(r.fromBufferAttribute(A,R),S[L+U+0]=r.x,S[L+U+1]=r.y,S[L+U+2]=r.z,S[L+U+3]=0),x===!0&&(r.fromBufferAttribute(C,R),S[L+U+4]=r.x,S[L+U+5]=r.y,S[L+U+6]=r.z,S[L+U+7]=0),m===!0&&(r.fromBufferAttribute(I,R),S[L+U+8]=r.x,S[L+U+9]=r.y,S[L+U+10]=r.z,S[L+U+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new Le(v,b)},n.set(o,f),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function Bg(i,e,t,n){let r=new WeakMap;function a(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function s(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}var vf=new Xt,ef=new xs(1,1),yf=new os,bf=new Fa,Mf=new ds,tf=[],nf=[],rf=new Float32Array(16),sf=new Float32Array(9),af=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=tf[r];if(a===void 0&&(a=new Float32Array(r),tf[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;af.set(n),i.uniformMatrix2fv(this.addr,!1,af),Et(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),Et(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),Et(t,n)}}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function ex(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(ef.compareFunction=Tc,a=ef):a=vf,t.setTexture2D(e||a,r)}function tx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||bf,r)}function nx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Mf,r)}function ix(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yf,r)}function rx(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Kg;case 5125:return Jg;case 36294:return $g;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function sx(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function ox(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function lx(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function cx(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hx(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ux(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function px(i,e){i.uniform3iv(this.addr,e)}function mx(i,e){i.uniform4iv(this.addr,e)}function gx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function vx(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,r=e.length,a=rl(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||vf,a[s])}function bx(i,e,t){let n=this.cache,r=e.length,a=rl(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||bf,a[s])}function Mx(i,e,t){let n=this.cache,r=e.length,a=rl(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Mf,a[s])}function Sx(i,e,t){let n=this.cache,r=e.length,a=rl(t,r);Tt(n,a)||(i.uniform1iv(this.addr,a),Et(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||yf,a[s])}function wx(i){switch(i){case 5126:return sx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function of(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,r=n.length;for(zc.lastIndex=0;;){let a=zc.exec(n),s=zc.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){of(t,c===void 0?new kc(o,i,e):new Vc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Gc(o),of(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);Tx(a,s,this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ex=37297,Ax=0;function Cx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var cf=new Ke;function Rx(i){nt._getMatrix(cf,nt.workingColorSpace,i);let e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case rs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Cx(i.getShaderSource(e),o)}else return a}function Ix(i,e){let t=Rx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,e){let t;switch(e){case bu:t="Linear";break;case Mu:t="Reinhard";break;case Su:t="Cineon";break;case wu:t="ACESFilmic";break;case Eu:t="AgX";break;case Au:t="Neutral";break;case Tu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new V;function Lx(){nt.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Gs(i){return i!==""}function uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(Fx,Bx)}var Ox=new Map;function Bx(i,e){let t=Je[e];if(t===void 0){let n=Ox.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(i){return i.replace(zx,kx)}function kx(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===eu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function Gx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Gi:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function Wx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mc:e="ENVMAP_BLENDING_MULTIPLY";break;case vu:e="ENVMAP_BLENDING_MIX";break;case yu:e="ENVMAP_BLENDING_ADD";break}return e}function Xx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qx(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=Vx(t),c=Gx(t),h=Hx(t),u=Wx(t),f=Xx(t),p=Dx(t),x=Ux(a),m=r.createProgram(),g,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Gs).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Gs).join(`
`),d.length>0&&(d+=`
`)):(g=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),d=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Je.tonemapping_pars_fragment:"",t.toneMapping!==ni?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),s=Hc(s),s=uf(s,t),s=ff(s,t),o=Hc(o),o=uf(o,t),o=ff(o,t),s=df(s),o=df(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+g+s,v=_+d+o,b=lf(r,r.VERTEX_SHADER,y),S=lf(r,r.FRAGMENT_SHADER,v);r.attachShader(m,b),r.attachShader(m,S),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(A){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(b)||"",L=r.getShaderInfoLog(S)||"",R=C.trim(),U=I.trim(),z=L.trim(),B=!0,G=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,b,S);else{let J=hf(r,b,"vertex"),$=hf(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+J+`
`+$)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(U===""||z==="")&&(G=!1);G&&(A.diagnostics={runnable:B,programLog:R,vertexShader:{log:U,prefix:g},fragmentShader:{log:z,prefix:d}})}r.deleteShader(b),r.deleteShader(S),w=new Br(r,m),M=Nx(r,m)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(m,Ex)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var Yx=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}};function Zx(i,e,t,n,r,a,s){let o=new cs,l=new Wc,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,T,A,C,I){let L=C.fog,R=I.geometry,U=M.isMeshStandardMaterial?C.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),B=z&&z.mapping===Fs?z.image.height:null,G=x[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=J!==void 0?J.length:0,te=0;R.morphAttributes.position!==void 0&&(te=1),R.morphAttributes.normal!==void 0&&(te=2),R.morphAttributes.color!==void 0&&(te=3);let K,Z,re,Y;if(G){let tt=On[G];K=tt.vertexShader,Z=tt.fragmentShader}else K=M.vertexShader,Z=M.fragmentShader,l.update(M),re=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let q=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),se=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,_e=!!M.map,Ze=!!M.matcap,O=!!z,Oe=!!M.aoMap,Ne=!!M.lightMap,Ae=!!M.bumpMap,ye=!!M.normalMap,qe=!!M.displacementMap,be=!!M.emissiveMap,ze=!!M.metalnessMap,at=!!M.roughnessMap,et=M.anisotropy>0,N=M.clearcoat>0,P=M.dispersion>0,W=M.iridescence>0,ie=M.sheen>0,oe=M.transmission>0,ne=et&&!!M.anisotropyMap,Ce=N&&!!M.clearcoatMap,pe=N&&!!M.clearcoatNormalMap,Pe=N&&!!M.clearcoatRoughnessMap,Te=W&&!!M.iridescenceMap,de=W&&!!M.iridescenceThicknessMap,ve=ie&&!!M.sheenColorMap,De=ie&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,xe=!!M.specularColorMap,Fe=!!M.specularIntensityMap,k=oe&&!!M.transmissionMap,ue=oe&&!!M.thicknessMap,ge=!!M.gradientMap,Se=!!M.alphaMap,ce=M.alphaTest>0,ae=!!M.alphaHash,Re=!!M.extensions,Xe=ni;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let ht={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:Z,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:se,instancingColor:se&&I.instanceColor!==null,instancingMorph:se&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ni,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:Ze,envMap:O,envMapMode:O&&z.mapping,envMapCubeUVHeight:B,aoMap:Oe,lightMap:Ne,bumpMap:Ae,normalMap:ye,displacementMap:f&&qe,emissiveMap:be,normalMapObjectSpace:ye&&M.normalMapType===Pu,normalMapTangentSpace:ye&&M.normalMapType===wc,metalnessMap:ze,roughnessMap:at,anisotropy:et,anisotropyMap:ne,clearcoat:N,clearcoatMap:Ce,clearcoatNormalMap:pe,clearcoatRoughnessMap:Pe,dispersion:P,iridescence:W,iridescenceMap:Te,iridescenceThicknessMap:de,sheen:ie,sheenColorMap:ve,sheenRoughnessMap:De,specularMap:Ee,specularColorMap:xe,specularIntensityMap:Fe,transmission:oe,transmissionMap:k,thicknessMap:ue,gradientMap:ge,opaque:M.transparent===!1&&M.blending===Di&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:ce,alphaHash:ae,combine:M.combine,mapUv:_e&&m(M.map.channel),aoMapUv:Oe&&m(M.aoMap.channel),lightMapUv:Ne&&m(M.lightMap.channel),bumpMapUv:Ae&&m(M.bumpMap.channel),normalMapUv:ye&&m(M.normalMap.channel),displacementMapUv:qe&&m(M.displacementMap.channel),emissiveMapUv:be&&m(M.emissiveMap.channel),metalnessMapUv:ze&&m(M.metalnessMap.channel),roughnessMapUv:at&&m(M.roughnessMap.channel),anisotropyMapUv:ne&&m(M.anisotropyMap.channel),clearcoatMapUv:Ce&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(M.sheenRoughnessMap.channel),specularMapUv:Ee&&m(M.specularMap.channel),specularColorMapUv:xe&&m(M.specularColorMap.channel),specularIntensityMapUv:Fe&&m(M.specularIntensityMap.channel),transmissionMapUv:k&&m(M.transmissionMap.channel),thicknessMapUv:ue&&m(M.thicknessMap.channel),alphaMapUv:Se&&m(M.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ye||et),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(_e||Se),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fn,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function d(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)T.push(A),T.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(T,M),y(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function _(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let T=x[M.type],A;if(T){let C=On[T];A=Gu.clone(C.uniforms)}else A=M.uniforms;return A}function b(M,T){let A;for(let C=0,I=h.length;C<I;C++){let L=h[C];if(L.cacheKey===T){A=L,++A.usedTimes;break}}return A===void 0&&(A=new qx(i,T,M,a),h.push(A)),A}function S(M){if(--M.usedTimes===0){let T=h.indexOf(M);h[T]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:w}}function Kx(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(u,f,p,x,m,g){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=m,d.group=g),e++,d}function o(u,f,p,x,m,g){let d=s(u,f,p,x,m,g);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(u,f,p,x,m,g){let d=s(u,f,p,x,m,g);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Jx),n.length>1&&n.sort(f||mf),r.length>1&&r.sort(f||mf)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:o,unshift:l,finish:h,sort:c}}function $x(){let i=new WeakMap;function e(n,r){let a=i.get(n),s;return a===void 0?(s=new gf,i.set(n,[s])):r>=a.length?(s=new gf,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Qe};break;case"SpotLight":t={position:new V,direction:new V,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e_=0;function t_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n_(i){let e=new jx,t=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,a=new it,s=new it;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,x=0,m=0,g=0,d=0,_=0,y=0,v=0,b=0,S=0,E=0;c.sort(t_);for(let M=0,T=c.length;M<T;M++){let A=c[M],C=A.color,I=A.intensity,L=A.distance,R=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*I,u+=C.g*I,f+=C.b*I;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],I);E++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,B=t.get(A);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=R,n.directionalShadowMatrix[p]=A.shadow.matrix,_++}n.directional[p]=U,p++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(C).multiplyScalar(I),U.distance=L,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[m]=U;let z=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,z.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[m]=z.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[m]=B,n.spotShadowMap[m]=R,v++}m++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(C).multiplyScalar(I),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=U,g++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,B=t.get(A);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=R,n.pointShadowMatrix[x]=A.shadow.matrix,y++}n.point[x]=U,x++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(I),U.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[d]=U,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==p||w.pointLength!==x||w.spotLength!==m||w.rectAreaLength!==g||w.hemiLength!==d||w.numDirectionalShadows!==_||w.numPointShadows!==y||w.numSpotShadows!==v||w.numSpotMaps!==b||w.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=m,n.rectArea.length=g,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,w.directionalLength=p,w.pointLength=x,w.spotLength=m,w.rectAreaLength=g,w.hemiLength=d,w.numDirectionalShadows=_,w.numPointShadows=y,w.numSpotShadows=v,w.numSpotMaps=b,w.numLightProbes=E,n.version=e_++)}function l(c,h){let u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let y=c[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),s.identity(),a.copy(y.matrixWorld),a.premultiply(g),s.extractRotation(a),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),x++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function xf(i){let e=new n_(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function a(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function i_(i){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new xf(i),e.set(r,[o])):a>=s.length?(o=new xf(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`;function a_(i,e,t){let n=new Er,r=new Le,a=new Le,s=new bt,o=new Za({depthPacking:Iu}),l=new Ka,c={},h=t.maxTextureSize,u={[$n]:qt,[qt]:$n,[Fn]:Fn},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:r_,fragmentShader:s_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Rt;x.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new It(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let d=this.type;this.render=function(S,E,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ti),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=d!==Nn&&this.type===Nn,L=d===Nn&&this.type!==Nn;for(let R=0,U=S.length;R<U;R++){let z=S[R],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let G=B.getFrameExtents();if(r.multiply(G),a.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/G.x),r.x=a.x*G.x,B.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/G.y),r.y=a.y*G.y,B.mapSize.y=a.y)),B.map===null||I===!0||L===!0){let $=this.type!==Nn?{minFilter:Kt,magFilter:Kt}:{};B.map!==null&&B.map.dispose(),B.map=new Dn(r.x,r.y,$),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let J=B.getViewportCount();for(let $=0;$<J;$++){let te=B.getViewport($);s.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),C.viewport(s),B.updateMatrices(z,$),n=B.getFrustum(),v(E,w,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Nn&&_(B,w),B.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(M,T,A)};function _(S,E){let w=e.update(m);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Dn(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,w,f,m,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,w,p,m,null)}function y(S,E,w,M){let T=null,A=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=T.uuid,I=E.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let R=L[I];R===void 0&&(R=T.clone(),L[I]=R,E.addEventListener("dispose",b)),T=R}if(T.visible=E.visible,T.wireframe=E.wireframe,M===Nn?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=w}return T}function v(S,E,w,M,T){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===Nn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=e.update(S),L=S.material;if(Array.isArray(L)){let R=I.groups;for(let U=0,z=R.length;U<z;U++){let B=R[U],G=L[B.materialIndex];if(G&&G.visible){let J=y(S,G,M,T);S.onBeforeShadow(i,S,E,w,I,J,B),i.renderBufferDirect(w,null,I,J,S,B),S.onAfterShadow(i,S,E,w,I,J,B)}}}else if(L.visible){let R=y(S,L,M,T);S.onBeforeShadow(i,S,E,w,I,R,null),i.renderBufferDirect(w,null,I,R,S,null),S.onAfterShadow(i,S,E,w,I,R,null)}}let C=S.children;for(let I=0,L=C.length;I<L;I++)v(C[I],E,w,M,T)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let M=c[w],T=S.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var o_={[ao]:oo,[lo]:uo,[co]:fo,[Ui]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:Ui};function l_(i,e){function t(){let k=!1,ue=new bt,ge=null,Se=new bt(0,0,0,0);return{setMask:function(ce){ge!==ce&&!k&&(i.colorMask(ce,ce,ce,ce),ge=ce)},setLocked:function(ce){k=ce},setClear:function(ce,ae,Re,Xe,ht){ht===!0&&(ce*=Xe,ae*=Xe,Re*=Xe),ue.set(ce,ae,Re,Xe),Se.equals(ue)===!1&&(i.clearColor(ce,ae,Re,Xe),Se.copy(ue))},reset:function(){k=!1,ge=null,Se.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,ge=null,Se=null,ce=null;return{setReversed:function(ae){if(ue!==ae){let Re=e.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ue=ae;let Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return ue},setTest:function(ae){ae?q(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(ae){ge!==ae&&!k&&(i.depthMask(ae),ge=ae)},setFunc:function(ae){if(ue&&(ae=o_[ae]),Se!==ae){switch(ae){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Ui:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ae}},setLocked:function(ae){k=ae},setClear:function(ae){ce!==ae&&(ue&&(ae=1-ae),i.clearDepth(ae),ce=ae)},reset:function(){k=!1,ge=null,Se=null,ce=null,ue=!1}}}function r(){let k=!1,ue=null,ge=null,Se=null,ce=null,ae=null,Re=null,Xe=null,ht=null;return{setTest:function(tt){k||(tt?q(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(tt){ue!==tt&&!k&&(i.stencilMask(tt),ue=tt)},setFunc:function(tt,Hn,In){(ge!==tt||Se!==Hn||ce!==In)&&(i.stencilFunc(tt,Hn,In),ge=tt,Se=Hn,ce=In)},setOp:function(tt,Hn,In){(ae!==tt||Re!==Hn||Xe!==In)&&(i.stencilOp(tt,Hn,In),ae=tt,Re=Hn,Xe=In)},setLocked:function(tt){k=tt},setClear:function(tt){ht!==tt&&(i.clearStencil(tt),ht=tt)},reset:function(){k=!1,ue=null,ge=null,Se=null,ce=null,ae=null,Re=null,Xe=null,ht=null}}}let a=new t,s=new n,o=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,d=null,_=null,y=null,v=null,b=null,S=null,E=new Qe(0,0,0),w=0,M=!1,T=null,A=null,C=null,I=null,L=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=z>=2);let G=null,J={},$=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),K=new bt().fromArray($),Z=new bt().fromArray(te);function re(k,ue,ge,Se){let ce=new Uint8Array(4),ae=i.createTexture();i.bindTexture(k,ae),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<ge;Re++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ue+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ae}let Y={};Y[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),q(i.DEPTH_TEST),s.setFunc(Ui),Ae(!1),ye(hc),q(i.CULL_FACE),Oe(ti);function q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function le(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function se(k,ue){return u[k]!==ue?(i.bindFramebuffer(k,ue),u[k]=ue,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function he(k,ue){let ge=p,Se=!1;if(k){ge=f.get(ue),ge===void 0&&(ge=[],f.set(ue,ge));let ce=k.textures;if(ge.length!==ce.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Re=ce.length;ae<Re;ae++)ge[ae]=i.COLOR_ATTACHMENT0+ae;ge.length=ce.length,Se=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ge)}function _e(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let Ze={[gi]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};Ze[ru]=i.MIN,Ze[su]=i.MAX;let O={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(k,ue,ge,Se,ce,ae,Re,Xe,ht,tt){if(k===ti){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),k!==tu){if(k!==g||tt!==M){if((d!==gi||v!==gi)&&(i.blendEquation(i.FUNC_ADD),d=gi,v=gi),tt)switch(k){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,b=null,S=null,E.set(0,0,0),w=0,g=k,M=tt}return}ce=ce||ue,ae=ae||ge,Re=Re||Se,(ue!==d||ce!==v)&&(i.blendEquationSeparate(Ze[ue],Ze[ce]),d=ue,v=ce),(ge!==_||Se!==y||ae!==b||Re!==S)&&(i.blendFuncSeparate(O[ge],O[Se],O[ae],O[Re]),_=ge,y=Se,b=ae,S=Re),(Xe.equals(E)===!1||ht!==w)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ht),E.copy(Xe),w=ht),g=k,M=!1}function Ne(k,ue){k.side===Fn?le(i.CULL_FACE):q(i.CULL_FACE);let ge=k.side===qt;ue&&(ge=!ge),Ae(ge),k.blending===Di&&k.transparent===!1?Oe(ti):Oe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);let Se=k.stencilWrite;o.setTest(Se),Se&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),be(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(k){T!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),T=k)}function ye(k){k!==jh?(q(i.CULL_FACE),k!==A&&(k===hc?i.cullFace(i.BACK):k===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),A=k}function qe(k){k!==C&&(U&&i.lineWidth(k),C=k)}function be(k,ue,ge){k?(q(i.POLYGON_OFFSET_FILL),(I!==ue||L!==ge)&&(i.polygonOffset(ue,ge),I=ue,L=ge)):le(i.POLYGON_OFFSET_FILL)}function ze(k){k?q(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function at(k){k===void 0&&(k=i.TEXTURE0+R-1),G!==k&&(i.activeTexture(k),G=k)}function et(k,ue,ge){ge===void 0&&(G===null?ge=i.TEXTURE0+R-1:ge=G);let Se=J[ge];Se===void 0&&(Se={type:void 0,texture:void 0},J[ge]=Se),(Se.type!==k||Se.texture!==ue)&&(G!==ge&&(i.activeTexture(ge),G=ge),i.bindTexture(k,ue||Y[k]),Se.type=k,Se.texture=ue)}function N(){let k=J[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(k){K.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function De(k){Z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function Ee(k,ue){let ge=c.get(ue);ge===void 0&&(ge=new WeakMap,c.set(ue,ge));let Se=ge.get(k);Se===void 0&&(Se=i.getUniformBlockIndex(ue,k.name),ge.set(k,Se))}function xe(k,ue){let Se=c.get(ue).get(k);l.get(ue)!==Se&&(i.uniformBlockBinding(ue,Se,k.__bindingPointIndex),l.set(ue,Se))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,J={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,d=null,_=null,y=null,v=null,b=null,S=null,E=new Qe(0,0,0),w=0,M=!1,T=null,A=null,C=null,I=null,L=null,K.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:q,disable:le,bindFramebuffer:se,drawBuffers:he,useProgram:_e,setBlending:Oe,setMaterial:Ne,setFlipSided:Ae,setCullFace:ye,setLineWidth:qe,setPolygonOffset:be,setScissorTest:ze,activeTexture:at,bindTexture:et,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:W,texImage2D:Te,texImage3D:de,updateUBOMapping:Ee,uniformBlockBinding:xe,texStorage2D:pe,texStorage3D:Pe,texSubImage2D:ie,texSubImage3D:oe,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ce,scissor:ve,viewport:De,reset:Fe}}function c_(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,P){return p?new OffscreenCanvas(N,P):as("canvas")}function m(N,P,W){let ie=1,oe=et(N);if((oe.width>W||oe.height>W)&&(ie=W/Math.max(oe.width,oe.height)),ie<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ne=Math.floor(ie*oe.width),Ce=Math.floor(ie*oe.height);u===void 0&&(u=x(ne,Ce));let pe=P?x(ne,Ce):u;return pe.width=ne,pe.height=Ce,pe.getContext("2d").drawImage(N,0,0,ne,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+Ce+")."),pe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function g(N){return N.generateMipmaps}function d(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,P,W,ie,oe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ne=P;if(P===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8)),P===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),P===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8)),P===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),P===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),P===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),P===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),P===i.RGBA){let Ce=oe?rs:nt.getTransfer(ie);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=Ce===ot?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(N,P){let W;return N?P===null||P===bi||P===Ur?W=i.DEPTH24_STENCIL8:P===En?W=i.DEPTH32F_STENCIL8:P===Lr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===bi||P===Ur?W=i.DEPTH_COMPONENT24:P===En?W=i.DEPTH_COMPONENT32F:P===Lr&&(W=i.DEPTH_COMPONENT16),W}function b(N,P){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kt&&N.minFilter!==nn?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function S(N){let P=N.target;P.removeEventListener("dispose",S),w(P),P.isVideoTexture&&h.delete(P)}function E(N){let P=N.target;P.removeEventListener("dispose",E),T(P)}function w(N){let P=n.get(N);if(P.__webglInit===void 0)return;let W=N.source,ie=f.get(W);if(ie){let oe=ie[P.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(N),Object.keys(ie).length===0&&f.delete(W)}n.remove(N)}function M(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let W=N.source,ie=f.get(W);delete ie[P.__cacheKey],s.memory.textures--}function T(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(P.__webglFramebuffer[ie]))for(let oe=0;oe<P.__webglFramebuffer[ie].length;oe++)i.deleteFramebuffer(P.__webglFramebuffer[ie][oe]);else i.deleteFramebuffer(P.__webglFramebuffer[ie]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ie])}else{if(Array.isArray(P.__webglFramebuffer))for(let ie=0;ie<P.__webglFramebuffer.length;ie++)i.deleteFramebuffer(P.__webglFramebuffer[ie]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ie=0;ie<P.__webglColorRenderbuffer.length;ie++)P.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ie]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=N.textures;for(let ie=0,oe=W.length;ie<oe;ie++){let ne=n.get(W[ie]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),s.memory.textures--),n.remove(W[ie])}n.remove(N)}let A=0;function C(){A=0}function I(){let N=A;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),A+=1,N}function L(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function R(N,P){let W=n.get(N);if(N.isVideoTexture&&ze(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let ie=N.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,N,P);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+P)}function U(N,P){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Y(W,N,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+P)}function z(N,P){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Y(W,N,P);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+P)}function B(N,P){let W=n.get(N);if(N.version>0&&W.__version!==N.version){q(W,N,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+P)}let G={[Pa]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},J={[Kt]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},$={[Lu]:i.NEVER,[Bu]:i.ALWAYS,[Du]:i.LESS,[Tc]:i.LEQUAL,[Uu]:i.EQUAL,[Ou]:i.GEQUAL,[Nu]:i.GREATER,[Fu]:i.NOTEQUAL};function te(N,P){if(P.type===En&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===nn||P.magFilter===go||P.magFilter===Os||P.magFilter===yi||P.minFilter===nn||P.minFilter===go||P.minFilter===Os||P.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,G[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,G[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,G[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,J[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,J[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,$[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Kt||P.minFilter!==Os&&P.minFilter!==yi||P.type===En&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function K(N,P){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",S));let ie=P.source,oe=f.get(ie);oe===void 0&&(oe={},f.set(ie,oe));let ne=L(P);if(ne!==N.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,W=!0),oe[ne].usedTimes++;let Ce=oe[N.__cacheKey];Ce!==void 0&&(oe[N.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(P)),N.__cacheKey=ne,N.__webglTexture=oe[ne].texture}return W}function Z(N,P,W){return Math.floor(Math.floor(N/W)/P)}function re(N,P,W,ie){let ne=N.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,W,ie,P.data);else{ne.sort((de,ve)=>de.start-ve.start);let Ce=0;for(let de=1;de<ne.length;de++){let ve=ne[Ce],De=ne[de],Ee=ve.start+ve.count,xe=Z(De.start,P.width,4),Fe=Z(ve.start,P.width,4);De.start<=Ee+1&&xe===Fe&&Z(De.start+De.count-1,P.width,4)===xe?ve.count=Math.max(ve.count,De.start+De.count-ve.start):(++Ce,ne[Ce]=De)}ne.length=Ce+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let de=0,ve=ne.length;de<ve;de++){let De=ne[de],Ee=Math.floor(De.start/4),xe=Math.ceil(De.count/4),Fe=Ee%P.width,k=Math.floor(Ee/P.width),ue=xe,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Fe,k,ue,ge,W,ie,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Y(N,P,W){let ie=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ie=i.TEXTURE_3D);let oe=K(N,P),ne=P.source;t.bindTexture(ie,N.__webglTexture,i.TEXTURE0+W);let Ce=n.get(ne);if(ne.version!==Ce.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let pe=nt.getPrimaries(nt.workingColorSpace),Pe=P.colorSpace===ii?null:nt.getPrimaries(P.colorSpace),Te=P.colorSpace===ii||pe===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let de=m(P.image,!1,r.maxTextureSize);de=at(P,de);let ve=a.convert(P.format,P.colorSpace),De=a.convert(P.type),Ee=y(P.internalFormat,ve,De,P.colorSpace,P.isVideoTexture);te(ie,P);let xe,Fe=P.mipmaps,k=P.isVideoTexture!==!0,ue=Ce.__version===void 0||oe===!0,ge=ne.dataReady,Se=b(P,de);if(P.isDepthTexture)Ee=v(P.format===Nr,P.type),ue&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ee,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Ee,de.width,de.height,0,ve,De,null));else if(P.isDataTexture)if(Fe.length>0){k&&ue&&t.texStorage2D(i.TEXTURE_2D,Se,Ee,Fe[0].width,Fe[0].height);for(let ce=0,ae=Fe.length;ce<ae;ce++)xe=Fe[ce],k?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,ve,De,xe.data):t.texImage2D(i.TEXTURE_2D,ce,Ee,xe.width,xe.height,0,ve,De,xe.data);P.generateMipmaps=!1}else k?(ue&&t.texStorage2D(i.TEXTURE_2D,Se,Ee,de.width,de.height),ge&&re(P,de,ve,De)):t.texImage2D(i.TEXTURE_2D,0,Ee,de.width,de.height,0,ve,De,de.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){k&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ee,Fe[0].width,Fe[0].height,de.depth);for(let ce=0,ae=Fe.length;ce<ae;ce++)if(xe=Fe[ce],P.format!==pn)if(ve!==null)if(k){if(ge)if(P.layerUpdates.size>0){let Re=Dc(xe.width,xe.height,P.format,P.type);for(let Xe of P.layerUpdates){let ht=xe.data.subarray(Xe*Re/xe.data.BYTES_PER_ELEMENT,(Xe+1)*Re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Xe,xe.width,xe.height,1,ve,ht)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,de.depth,ve,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Ee,xe.width,xe.height,de.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,de.depth,ve,De,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Ee,xe.width,xe.height,de.depth,0,ve,De,xe.data)}else{k&&ue&&t.texStorage2D(i.TEXTURE_2D,Se,Ee,Fe[0].width,Fe[0].height);for(let ce=0,ae=Fe.length;ce<ae;ce++)xe=Fe[ce],P.format!==pn?ve!==null?k?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Ee,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,ve,De,xe.data):t.texImage2D(i.TEXTURE_2D,ce,Ee,xe.width,xe.height,0,ve,De,xe.data)}else if(P.isDataArrayTexture)if(k){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Ee,de.width,de.height,de.depth),ge)if(P.layerUpdates.size>0){let ce=Dc(de.width,de.height,P.format,P.type);for(let ae of P.layerUpdates){let Re=de.data.subarray(ae*ce/de.data.BYTES_PER_ELEMENT,(ae+1)*ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,de.width,de.height,1,ve,De,Re)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ve,De,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,de.width,de.height,de.depth,0,ve,De,de.data);else if(P.isData3DTexture)k?(ue&&t.texStorage3D(i.TEXTURE_3D,Se,Ee,de.width,de.height,de.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ve,De,de.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,de.width,de.height,de.depth,0,ve,De,de.data);else if(P.isFramebufferTexture){if(ue)if(k)t.texStorage2D(i.TEXTURE_2D,Se,Ee,de.width,de.height);else{let ce=de.width,ae=de.height;for(let Re=0;Re<Se;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ee,ce,ae,0,ve,De,null),ce>>=1,ae>>=1}}else if(Fe.length>0){if(k&&ue){let ce=et(Fe[0]);t.texStorage2D(i.TEXTURE_2D,Se,Ee,ce.width,ce.height)}for(let ce=0,ae=Fe.length;ce<ae;ce++)xe=Fe[ce],k?ge&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ve,De,xe):t.texImage2D(i.TEXTURE_2D,ce,Ee,ve,De,xe);P.generateMipmaps=!1}else if(k){if(ue){let ce=et(de);t.texStorage2D(i.TEXTURE_2D,Se,Ee,ce.width,ce.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,De,de)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ve,De,de);g(P)&&d(ie),Ce.__version=ne.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function q(N,P,W){if(P.image.length!==6)return;let ie=K(N,P),oe=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let ne=n.get(oe);if(oe.version!==ne.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let Ce=nt.getPrimaries(nt.workingColorSpace),pe=P.colorSpace===ii?null:nt.getPrimaries(P.colorSpace),Pe=P.colorSpace===ii||Ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Te=P.isCompressedTexture||P.image[0].isCompressedTexture,de=P.image[0]&&P.image[0].isDataTexture,ve=[];for(let ae=0;ae<6;ae++)!Te&&!de?ve[ae]=m(P.image[ae],!0,r.maxCubemapSize):ve[ae]=de?P.image[ae].image:P.image[ae],ve[ae]=at(P,ve[ae]);let De=ve[0],Ee=a.convert(P.format,P.colorSpace),xe=a.convert(P.type),Fe=y(P.internalFormat,Ee,xe,P.colorSpace),k=P.isVideoTexture!==!0,ue=ne.__version===void 0||ie===!0,ge=oe.dataReady,Se=b(P,De);te(i.TEXTURE_CUBE_MAP,P);let ce;if(Te){k&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Fe,De.width,De.height);for(let ae=0;ae<6;ae++){ce=ve[ae].mipmaps;for(let Re=0;Re<ce.length;Re++){let Xe=ce[Re];P.format!==pn?Ee!==null?k?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,Xe.width,Xe.height,Ee,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,Fe,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,0,0,Xe.width,Xe.height,Ee,xe,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re,Fe,Xe.width,Xe.height,0,Ee,xe,Xe.data)}}}else{if(ce=P.mipmaps,k&&ue){ce.length>0&&Se++;let ae=et(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Fe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(de){k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ve[ae].width,ve[ae].height,Ee,xe,ve[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Fe,ve[ae].width,ve[ae].height,0,Ee,xe,ve[ae].data);for(let Re=0;Re<ce.length;Re++){let ht=ce[Re].image[ae].image;k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,ht.width,ht.height,Ee,xe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,Fe,ht.width,ht.height,0,Ee,xe,ht.data)}}else{k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ee,xe,ve[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Fe,Ee,xe,ve[ae]);for(let Re=0;Re<ce.length;Re++){let Xe=ce[Re];k?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,0,0,Ee,xe,Xe.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re+1,Fe,Ee,xe,Xe.image[ae])}}}g(P)&&d(i.TEXTURE_CUBE_MAP),ne.__version=oe.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function le(N,P,W,ie,oe,ne){let Ce=a.convert(W.format,W.colorSpace),pe=a.convert(W.type),Pe=y(W.internalFormat,Ce,pe,W.colorSpace),Te=n.get(P),de=n.get(W);if(de.__renderTarget=P,!Te.__hasExternalTextures){let ve=Math.max(1,P.width>>ne),De=Math.max(1,P.height>>ne);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,Pe,ve,De,P.depth,0,Ce,pe,null):t.texImage2D(oe,ne,Pe,ve,De,0,Ce,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),be(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,oe,de.__webglTexture,0,qe(P)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,oe,de.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(N,P,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let ie=P.depthTexture,oe=ie&&ie.isDepthTexture?ie.type:null,ne=v(P.stencilBuffer,oe),Ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=qe(P);be(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,ne,P.width,P.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ne,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ne,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,N)}else{let ie=P.textures;for(let oe=0;oe<ie.length;oe++){let ne=ie[oe],Ce=a.convert(ne.format,ne.colorSpace),pe=a.convert(ne.type),Pe=y(ne.internalFormat,Ce,pe,ne.colorSpace),Te=qe(P);W&&be(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Pe,P.width,P.height):be(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Pe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(P.depthTexture);ie.__renderTarget=P,(!ie.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),R(P.depthTexture,0);let oe=ie.__webglTexture,ne=qe(P);if(P.depthTexture.format===yr)be(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(P.depthTexture.format===Nr)be(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function _e(N){let P=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let ie=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ie){let oe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ie.removeEventListener("dispose",oe)};ie.addEventListener("dispose",oe),P.__depthDisposeCallback=oe}P.__boundDepthTexture=ie}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ie=N.texture.mipmaps;ie&&ie.length>0?he(P.__webglFramebuffer[0],N):he(P.__webglFramebuffer,N)}else if(W){P.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ie]),P.__webglDepthbuffer[ie]===void 0)P.__webglDepthbuffer[ie]=i.createRenderbuffer(),se(P.__webglDepthbuffer[ie],N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=P.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ne)}}else{let ie=N.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),se(P.__webglDepthbuffer,N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(N,P,W){let ie=n.get(N);P!==void 0&&le(ie.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&_e(N)}function O(N){let P=N.texture,W=n.get(N),ie=n.get(P);N.addEventListener("dispose",E);let oe=N.textures,ne=N.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=P.version,s.memory.textures++),ne){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let Pe=0;Pe<P.mipmaps.length;Pe++)W.__webglFramebuffer[pe][Pe]=i.createFramebuffer()}else W.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<P.mipmaps.length;pe++)W.__webglFramebuffer[pe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let pe=0,Pe=oe.length;pe<Pe;pe++){let Te=n.get(oe[pe]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),s.memory.textures++)}if(N.samples>0&&be(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){let Pe=oe[pe];W.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);let Te=a.convert(Pe.format,Pe.colorSpace),de=a.convert(Pe.type),ve=y(Pe.internalFormat,Te,de,Pe.colorSpace,N.isXRRenderTarget===!0),De=qe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ve,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),se(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),te(i.TEXTURE_CUBE_MAP,P);for(let pe=0;pe<6;pe++)if(P.mipmaps&&P.mipmaps.length>0)for(let Pe=0;Pe<P.mipmaps.length;Pe++)le(W.__webglFramebuffer[pe][Pe],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Pe);else le(W.__webglFramebuffer[pe],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(P)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,Pe=oe.length;pe<Pe;pe++){let Te=oe[pe],de=n.get(Te),ve=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,de.__webglTexture),te(ve,Te),le(W.__webglFramebuffer,N,Te,i.COLOR_ATTACHMENT0+pe,ve,0),g(Te)&&d(ve)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ie.__webglTexture),te(pe,P),P.mipmaps&&P.mipmaps.length>0)for(let Pe=0;Pe<P.mipmaps.length;Pe++)le(W.__webglFramebuffer[Pe],N,P,i.COLOR_ATTACHMENT0,pe,Pe);else le(W.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,pe,0);g(P)&&d(pe),t.unbindTexture()}N.depthBuffer&&_e(N)}function Oe(N){let P=N.textures;for(let W=0,ie=P.length;W<ie;W++){let oe=P[W];if(g(oe)){let ne=_(N),Ce=n.get(oe).__webglTexture;t.bindTexture(ne,Ce),d(ne),t.unbindTexture()}}}let Ne=[],Ae=[];function ye(N){if(N.samples>0){if(be(N)===!1){let P=N.textures,W=N.width,ie=N.height,oe=i.COLOR_BUFFER_BIT,ne=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(N),pe=P.length>1;if(pe)for(let Te=0;Te<P.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Pe=N.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Te=0;Te<P.length;Te++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);let de=n.get(P[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,oe,i.NEAREST),l===!0&&(Ne.length=0,Ae.length=0,Ne.push(i.COLOR_ATTACHMENT0+Te),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ne.push(ne),Ae.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Te=0;Te<P.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Te]);let de=n.get(P[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function qe(N){return Math.min(r.maxSamples,N.samples)}function be(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ze(N){let P=s.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function at(N,P){let W=N.colorSpace,ie=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Ni&&W!==ii&&(nt.getTransfer(W)===ot?(ie!==pn||oe!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function et(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=R,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=Ze,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=le,this.useMultisampledRTT=be}function h_(i,e){function t(n,r=ii){let a,s=nt.getTransfer(r);if(n===Tn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===_c)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===pn)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Nr)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===bo)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===Bs||n===zs||n===ks||n===Vs)if(s===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Bs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Bs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===To||n===Eo||n===Ao)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===wo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Io)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Co||n===Ro)return s===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Io)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Po)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===Yo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Xo)return s===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Ko||n===Jo||n===$o)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Zo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:u_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends jn{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,m=typeof XRWebGLBinding<"u",g=new qc,d={},_=t.getContextAttributes(),y=null,v=null,b=[],S=[],E=new Le,w=null,M=new Ot;M.viewport=new bt;let T=new Ot;T.viewport=new bt;let A=[M,T],C=new so,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let q=b[Y];return q===void 0&&(q=new wr,b[Y]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Y){let q=b[Y];return q===void 0&&(q=new wr,b[Y]=q),q.getGripSpace()},this.getHand=function(Y){let q=b[Y];return q===void 0&&(q=new wr,b[Y]=q),q.getHandSpace()};function R(Y){let q=S.indexOf(Y.inputSource);if(q===-1)return;let le=b[q];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||s),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){let q=S[Y];q!==null&&(S[Y]=null,b[Y].disconnect(q))}I=null,L=null,g.reset();for(let Y in d)delete d[Y];e.setRenderTarget(y),p=null,f=null,u=null,r=null,v=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",U),r.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,se=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Nr:yr,se=_.stencil?Ur:bi);let _e={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(_e),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Dn(f.textureWidth,f.textureHeight,{format:pn,type:Tn,depthTexture:new xs(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Dn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let q=0;q<Y.removed.length;q++){let le=Y.removed[q],se=S.indexOf(le);se>=0&&(S[se]=null,b[se].disconnect(le))}for(let q=0;q<Y.added.length;q++){let le=Y.added[q],se=S.indexOf(le);if(se===-1){for(let _e=0;_e<b.length;_e++)if(_e>=S.length){S.push(le),se=_e;break}else if(S[_e]===null){S[_e]=le,se=_e;break}if(se===-1)break}let he=b[se];he&&he.connect(le)}}let B=new V,G=new V;function J(Y,q,le){B.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(le.matrixWorld);let se=B.distanceTo(G),he=q.projectionMatrix.elements,_e=le.projectionMatrix.elements,Ze=he[14]/(he[10]-1),O=he[14]/(he[10]+1),Oe=(he[9]+1)/he[5],Ne=(he[9]-1)/he[5],Ae=(he[8]-1)/he[0],ye=(_e[8]+1)/_e[0],qe=Ze*Ae,be=Ze*ye,ze=se/(-Ae+ye),at=ze*-Ae;if(q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(at),Y.translateZ(ze),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),he[10]===-1)Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let et=Ze+ze,N=O+ze,P=qe-at,W=be+(se-at),ie=Oe*O/N*et,oe=Ne*O/N*et;Y.projectionMatrix.makePerspective(P,W,ie,oe,et,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,q){q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let q=Y.near,le=Y.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(le=g.depthFar)),C.near=T.near=M.near=q,C.far=T.far=M.far=le,(I!==C.near||L!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,L=C.far),C.layers.mask=Y.layers.mask|6,M.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let se=Y.parent,he=C.cameras;$(C,se);for(let _e=0;_e<he.length;_e++)$(he[_e],se);he.length===2?J(C,M,T):C.projectionMatrix.copy(M.projectionMatrix),te(Y,C,se)};function te(Y,q,le){le===null?Y.matrix.copy(q.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=br*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Y){return d[Y]};let K=null;function Z(Y,q){if(h=q.getViewerPose(c||s),x=q,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let se=!1;le.length!==C.cameras.length&&(C.cameras.length=0,se=!0);for(let O=0;O<le.length;O++){let Oe=le[O],Ne=null;if(p!==null)Ne=p.getViewport(Oe);else{let ye=u.getViewSubImage(f,Oe);Ne=ye.viewport,O===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let Ae=A[O];Ae===void 0&&(Ae=new Ot,Ae.layers.enable(O),Ae.viewport=new bt,A[O]=Ae),Ae.matrix.fromArray(Oe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Oe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),O===0&&(C.matrix.copy(Ae.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),se===!0&&C.cameras.push(Ae)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let O=u.getDepthInformation(le[0]);O&&O.isValid&&O.texture&&g.init(O,r.renderState)}if(he&&he.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<le.length;O++){let Oe=le[O].camera;if(Oe){let Ne=d[Oe];Ne||(Ne=new _s,d[Oe]=Ne);let Ae=u.getCameraImage(Oe);Ne.sourceTexture=Ae}}}}for(let le=0;le<b.length;le++){let se=S[le],he=b[le];se!==null&&he!==void 0&&he.update(se,q,c||s)}K&&K(Y,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),x=null}let re=new _f;re.setAnimationLoop(Z),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},qi=new rn,d_=new it;function p_(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Rc(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(g,d):d.isMeshToonMaterial?(a(g,d),u(g,d)):d.isMeshPhongMaterial?(a(g,d),h(g,d)):d.isMeshStandardMaterial?(a(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(a(g,d),x(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),m(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(s(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,_,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===qt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===qt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,qi.copy(v),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),g.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(qi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function s(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,_,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let _=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function m_(i,e,t,n){let r={},a={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(x(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",g));let b=y.program;n.updateUBOMapping(_,b);let S=e.render.frame;a[_.id]!==S&&(f(_),a[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let w=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,T=w.length;M<T;M++){let A=w[M];if(p(A,S,M,b)===!0){let C=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],L=0;for(let R=0;R<I.length;R++){let U=I[R],z=m(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+L,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,v,b){let S=_.value,E=y+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let w=b[E];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return b[E]=S,!0}else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function x(_){let y=_.uniforms,v=0,b=16;for(let E=0,w=y.length;E<w;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,A=M.length;T<A;T++){let C=M[T],I=Array.isArray(C.value)?C.value:[C.value];for(let L=0,R=I.length;L<R;L++){let U=I[L],z=m(U),B=v%b,G=B%z.boundary,J=B+G;v+=G,J!==0&&b-J<z.storage&&(v+=b-J),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function m(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=s.indexOf(y.__bindingPointIndex);s.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);s=[],r={},a={}}return{bind:l,update:c,dispose:d}}var il=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let x=new Uint32Array(4),m=new Int32Array(4),g=null,d=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Dt;let S=0,E=0,w=null,M=-1,T=null,A=new bt,C=new bt,I=null,L=new Qe(0),R=0,U=t.width,z=t.height,B=1,G=null,J=null,$=new bt(0,0,U,z),te=new bt(0,0,U,z),K=!1,Z=new Er,re=!1,Y=!1,q=new it,le=new V,se=new bt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ze(){return w===null?B:1}let O=n;function Oe(D,H){return t.getContext(D,H)}try{let D={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){let H="webgl2";if(O=Oe(H,D),O===null)throw Oe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ne,Ae,ye,qe,be,ze,at,et,N,P,W,ie,oe,ne,Ce,pe,Pe,Te,de,ve,De,Ee,xe,Fe;function k(){Ne=new Dg(O),Ne.init(),Ee=new h_(O,Ne),Ae=new Eg(O,Ne,e,Ee),ye=new l_(O,Ne),Ae.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),qe=new Fg(O),be=new Kx,ze=new c_(O,Ne,ye,be,Ae,Ee,qe),at=new Cg(v),et=new Lg(v),N=new Gp(O),xe=new wg(O,N),P=new Ug(O,N,qe,xe),W=new Bg(O,P,N,qe),de=new Og(O,Ae,ze),pe=new Ag(be),ie=new Zx(v,at,et,Ne,Ae,xe,pe),oe=new p_(v,be),ne=new $x,Ce=new i_(Ne),Te=new Sg(v,at,et,ye,W,p,l),Pe=new a_(v,W,Ae),Fe=new m_(O,qe,Ae,ye),ve=new Tg(O,Ne,qe),De=new Ng(O,Ne,qe),qe.programs=ie.programs,v.capabilities=Ae,v.extensions=Ne,v.properties=be,v.renderLists=ne,v.shadowMap=Pe,v.state=ye,v.info=qe}k();let ue=new Yc(v,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Ne.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ne.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(U,z,!1))},this.getSize=function(D){return D.set(U,z)},this.setSize=function(D,H,j=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=D,z=H,t.width=Math.floor(D*B),t.height=Math.floor(H*B),j===!0&&(t.style.width=D+"px",t.style.height=H+"px"),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(U*B,z*B).floor()},this.setDrawingBufferSize=function(D,H,j){U=D,z=H,B=j,t.width=Math.floor(D*j),t.height=Math.floor(H*j),this.setViewport(0,0,D,H)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy($)},this.setViewport=function(D,H,j,ee){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,H,j,ee),ye.viewport(A.copy($).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,H,j,ee){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,H,j,ee),ye.scissor(C.copy(te).multiplyScalar(B).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(D){ye.setScissorTest(K=D)},this.setOpaqueSort=function(D){G=D},this.setTransparentSort=function(D){J=D},this.getClearColor=function(D){return D.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,j=!0){let ee=0;if(D){let X=!1;if(w!==null){let me=w.texture.format;X=me===So||me===Mo||me===bo}if(X){let me=w.texture.type,we=me===Tn||me===bi||me===Lr||me===Ur||me===_o||me===vo,Ue=Te.getClearColor(),Ie=Te.getClearAlpha(),He=Ue.r,We=Ue.g,ke=Ue.b;we?(x[0]=He,x[1]=We,x[2]=ke,x[3]=Ie,O.clearBufferuiv(O.COLOR,0,x)):(m[0]=He,m[1]=We,m[2]=ke,m[3]=Ie,O.clearBufferiv(O.COLOR,0,m))}else ee|=O.COLOR_BUFFER_BIT}H&&(ee|=O.DEPTH_BUFFER_BIT),j&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Te.dispose(),ne.dispose(),Ce.dispose(),be.dispose(),at.dispose(),et.dispose(),W.dispose(),xe.dispose(),Fe.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",In),ue.removeEventListener("sessionend",fh),Ei.stop()};function ge(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=qe.autoReset,H=Pe.enabled,j=Pe.autoUpdate,ee=Pe.needsUpdate,X=Pe.type;k(),qe.autoReset=D,Pe.enabled=H,Pe.autoUpdate=j,Pe.needsUpdate=ee,Pe.type=X}function ce(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){let H=D.target;H.removeEventListener("dispose",ae),Re(H)}function Re(D){Xe(D),be.remove(D)}function Xe(D){let H=be.get(D).programs;H!==void 0&&(H.forEach(function(j){ie.releaseProgram(j)}),D.isShaderMaterial&&ie.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,j,ee,X,me){H===null&&(H=he);let we=X.isMesh&&X.matrixWorld.determinant()<0,Ue=sd(D,H,j,ee,X);ye.setMaterial(ee,we);let Ie=j.index,He=1;if(ee.wireframe===!0){if(Ie=P.getWireframeAttribute(j),Ie===void 0)return;He=2}let We=j.drawRange,ke=j.attributes.position,je=We.start*He,ut=(We.start+We.count)*He;me!==null&&(je=Math.max(je,me.start*He),ut=Math.min(ut,(me.start+me.count)*He)),Ie!==null?(je=Math.max(je,0),ut=Math.min(ut,Ie.count)):ke!=null&&(je=Math.max(je,0),ut=Math.min(ut,ke.count));let Mt=ut-je;if(Mt<0||Mt===1/0)return;xe.setup(X,ee,Ue,j,Ie);let pt,dt=ve;if(Ie!==null&&(pt=N.get(Ie),dt=De,dt.setIndex(pt)),X.isMesh)ee.wireframe===!0?(ye.setLineWidth(ee.wireframeLinewidth*Ze()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(X.isLine){let Ve=ee.linewidth;Ve===void 0&&(Ve=1),ye.setLineWidth(Ve*Ze()),X.isLineSegments?dt.setMode(O.LINES):X.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else X.isPoints?dt.setMode(O.POINTS):X.isSprite&&dt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,_t=X._multiDrawCounts,st=X._multiDrawCount,jt=Ie?N.get(Ie).bytesPerElement:1,nr=be.get(ee).currentProgram.getUniforms();for(let Qt=0;Qt<st;Qt++)nr.setValue(O,"_gl_DrawID",Qt),dt.render(Ve[Qt]/jt,_t[Qt])}else if(X.isInstancedMesh)dt.renderInstances(je,Mt,X.count);else if(j.isInstancedBufferGeometry){let Ve=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,_t=Math.min(j.instanceCount,Ve);dt.renderInstances(je,Mt,_t)}else dt.render(je,Mt)};function ht(D,H,j){D.transparent===!0&&D.side===Fn&&D.forceSinglePass===!1?(D.side=qt,D.needsUpdate=!0,Qs(D,H,j),D.side=$n,D.needsUpdate=!0,Qs(D,H,j),D.side=Fn):Qs(D,H,j)}this.compile=function(D,H,j=null){j===null&&(j=D),d=Ce.get(j),d.init(H),y.push(d),j.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),D!==j&&D.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let ee=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let Ue=me[we];ht(Ue,j,X),ee.add(Ue)}else ht(me,j,X),ee.add(me)}),d=y.pop(),ee},this.compileAsync=function(D,H,j=null){let ee=this.compile(D,H,j);return new Promise(X=>{function me(){if(ee.forEach(function(we){be.get(we).currentProgram.isReady()&&ee.delete(we)}),ee.size===0){X(D);return}setTimeout(me,10)}Ne.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let tt=null;function Hn(D){tt&&tt(D)}function In(){Ei.stop()}function fh(){Ei.start()}let Ei=new _f;Ei.setAnimationLoop(Hn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(D){tt=D,ue.setAnimationLoop(D),D===null?Ei.stop():Ei.start()},ue.addEventListener("sessionstart",In),ue.addEventListener("sessionend",fh),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,H,w),d=Ce.get(D,y.length),d.init(H),y.push(d),q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(q,wn,H.reversedDepth),Y=this.localClippingEnabled,re=pe.init(this.clippingPlanes,Y),g=ne.get(D,_.length),g.init(),_.push(g),ue.enabled===!0&&ue.isPresenting===!0){let me=v.xr.getDepthSensingMesh();me!==null&&Sl(me,H,-1/0,v.sortObjects)}Sl(D,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(G,J),_e=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,_e&&Te.addToRenderList(g,D),this.info.render.frame++,re===!0&&pe.beginShadows();let j=d.state.shadowsArray;Pe.render(j,D,H),re===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=g.opaque,X=g.transmissive;if(d.setupLights(),H.isArrayCamera){let me=H.cameras;if(X.length>0)for(let we=0,Ue=me.length;we<Ue;we++){let Ie=me[we];ph(ee,X,D,Ie)}_e&&Te.render(D);for(let we=0,Ue=me.length;we<Ue;we++){let Ie=me[we];dh(g,D,Ie,Ie.viewport)}}else X.length>0&&ph(ee,X,D,H),_e&&Te.render(D),dh(g,D,H);w!==null&&E===0&&(ze.updateMultisampleRenderTarget(w),ze.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(v,D,H),xe.resetDefaultState(),M=-1,T=null,y.pop(),y.length>0?(d=y[y.length-1],re===!0&&pe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Sl(D,H,j,ee){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)d.pushLight(D),D.castShadow&&d.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Z.intersectsSprite(D)){ee&&se.setFromMatrixPosition(D.matrixWorld).applyMatrix4(q);let we=W.update(D),Ue=D.material;Ue.visible&&g.push(D,we,Ue,j,se.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Z.intersectsObject(D))){let we=W.update(D),Ue=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),se.copy(D.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),se.copy(we.boundingSphere.center)),se.applyMatrix4(D.matrixWorld).applyMatrix4(q)),Array.isArray(Ue)){let Ie=we.groups;for(let He=0,We=Ie.length;He<We;He++){let ke=Ie[He],je=Ue[ke.materialIndex];je&&je.visible&&g.push(D,we,je,j,se.z,ke)}}else Ue.visible&&g.push(D,we,Ue,j,se.z,null)}}let me=D.children;for(let we=0,Ue=me.length;we<Ue;we++)Sl(me[we],H,j,ee)}function dh(D,H,j,ee){let X=D.opaque,me=D.transmissive,we=D.transparent;d.setupLightsView(j),re===!0&&pe.setGlobalState(v.clippingPlanes,j),ee&&ye.viewport(A.copy(ee)),X.length>0&&js(X,H,j),me.length>0&&js(me,H,j),we.length>0&&js(we,H,j),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ph(D,H,j,ee){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new Dn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Dr:Tn,minFilter:yi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let me=d.state.transmissionRenderTarget[ee.id],we=ee.viewport||A;me.setSize(we.z*v.transmissionResolutionScale,we.w*v.transmissionResolutionScale);let Ue=v.getRenderTarget(),Ie=v.getActiveCubeFace(),He=v.getActiveMipmapLevel();v.setRenderTarget(me),v.getClearColor(L),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),_e&&Te.render(j);let We=v.toneMapping;v.toneMapping=ni;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),re===!0&&pe.setGlobalState(v.clippingPlanes,ee),js(D,j,ee),ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ut=0,Mt=H.length;ut<Mt;ut++){let pt=H[ut],dt=pt.object,Ve=pt.geometry,_t=pt.material,st=pt.group;if(_t.side===Fn&&dt.layers.test(ee.layers)){let jt=_t.side;_t.side=qt,_t.needsUpdate=!0,mh(dt,j,ee,Ve,_t,st),_t.side=jt,_t.needsUpdate=!0,je=!0}}je===!0&&(ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me))}v.setRenderTarget(Ue,Ie,He),v.setClearColor(L,R),ke!==void 0&&(ee.viewport=ke),v.toneMapping=We}function js(D,H,j){let ee=H.isScene===!0?H.overrideMaterial:null;for(let X=0,me=D.length;X<me;X++){let we=D[X],Ue=we.object,Ie=we.geometry,He=we.group,We=we.material;We.allowOverride===!0&&ee!==null&&(We=ee),Ue.layers.test(j.layers)&&mh(Ue,H,j,Ie,We,He)}}function mh(D,H,j,ee,X,me){D.onBeforeRender(v,H,j,ee,X,me),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(v,H,j,ee,D,me),X.transparent===!0&&X.side===Fn&&X.forceSinglePass===!1?(X.side=qt,X.needsUpdate=!0,v.renderBufferDirect(j,H,ee,X,D,me),X.side=$n,X.needsUpdate=!0,v.renderBufferDirect(j,H,ee,X,D,me),X.side=Fn):v.renderBufferDirect(j,H,ee,X,D,me),D.onAfterRender(v,H,j,ee,X,me)}function Qs(D,H,j){H.isScene!==!0&&(H=he);let ee=be.get(D),X=d.state.lights,me=d.state.shadowsArray,we=X.state.version,Ue=ie.getParameters(D,X.state,me,H,j),Ie=ie.getProgramCacheKey(Ue),He=ee.programs;ee.environment=D.isMeshStandardMaterial?H.environment:null,ee.fog=H.fog,ee.envMap=(D.isMeshStandardMaterial?et:at).get(D.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,He===void 0&&(D.addEventListener("dispose",ae),He=new Map,ee.programs=He);let We=He.get(Ie);if(We!==void 0){if(ee.currentProgram===We&&ee.lightsStateVersion===we)return xh(D,Ue),We}else Ue.uniforms=ie.getUniforms(D),D.onBeforeCompile(Ue,v),We=ie.acquireProgram(Ue,Ie),He.set(Ie,We),ee.uniforms=Ue.uniforms;let ke=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ke.clippingPlanes=pe.uniform),xh(D,Ue),ee.needsLights=od(D),ee.lightsStateVersion=we,ee.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=We,ee.uniformsList=null,We}function gh(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=Br.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function xh(D,H){let j=be.get(D);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function sd(D,H,j,ee,X){H.isScene!==!0&&(H=he),ze.resetTextureUnits();let me=H.fog,we=ee.isMeshStandardMaterial?H.environment:null,Ue=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ni,Ie=(ee.isMeshStandardMaterial?et:at).get(ee.envMap||we),He=ee.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!j.morphAttributes.position,je=!!j.morphAttributes.normal,ut=!!j.morphAttributes.color,Mt=ni;ee.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Mt=v.toneMapping);let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dt=pt!==void 0?pt.length:0,Ve=be.get(ee),_t=d.state.lights;if(re===!0&&(Y===!0||D!==T)){let Ht=D===T&&ee.id===M;pe.setState(ee,D,Ht)}let st=!1;ee.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==_t.state.version||Ve.outputColorSpace!==Ue||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==Ie||ee.fog===!0&&Ve.fog!==me||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==pe.numPlanes||Ve.numIntersection!==pe.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==We||Ve.morphTargets!==ke||Ve.morphNormals!==je||Ve.morphColors!==ut||Ve.toneMapping!==Mt||Ve.morphTargetsCount!==dt)&&(st=!0):(st=!0,Ve.__version=ee.version);let jt=Ve.currentProgram;st===!0&&(jt=Qs(ee,H,X));let nr=!1,Qt=!1,Xr=!1,vt=jt.getUniforms(),cn=Ve.uniforms;if(ye.useProgram(jt.program)&&(nr=!0,Qt=!0,Xr=!0),ee.id!==M&&(M=ee.id,Qt=!0),nr||T!==D){ye.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",D.projectionMatrix),vt.setValue(O,"viewMatrix",D.matrixWorldInverse);let Zt=vt.map.cameraPosition;Zt!==void 0&&Zt.setValue(O,le.setFromMatrixPosition(D.matrixWorld)),Ae.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&vt.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,Qt=!0,Xr=!0)}if(X.isSkinnedMesh){vt.setOptional(O,X,"bindMatrix"),vt.setOptional(O,X,"bindMatrixInverse");let Ht=X.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),vt.setValue(O,"boneTexture",Ht.boneTexture,ze))}X.isBatchedMesh&&(vt.setOptional(O,X,"batchingTexture"),vt.setValue(O,"batchingTexture",X._matricesTexture,ze),vt.setOptional(O,X,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",X._indirectTexture,ze),vt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",X._colorsTexture,ze));let hn=j.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&de.update(X,j,jt),(Qt||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,vt.setValue(O,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(cn.envMap.value=Ie,cn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&H.environment!==null&&(cn.envMapIntensity.value=H.environmentIntensity),Qt&&(vt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&ad(cn,Xr),me&&ee.fog===!0&&oe.refreshFogUniforms(cn,me),oe.refreshMaterialUniforms(cn,ee,B,z,d.state.transmissionRenderTarget[D.id]),Br.upload(O,gh(Ve),cn,ze)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Br.upload(O,gh(Ve),cn,ze),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&vt.setValue(O,"center",X.center),vt.setValue(O,"modelViewMatrix",X.modelViewMatrix),vt.setValue(O,"normalMatrix",X.normalMatrix),vt.setValue(O,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Ht=ee.uniformsGroups;for(let Zt=0,wl=Ht.length;Zt<wl;Zt++){let Ai=Ht[Zt];Fe.update(Ai,jt),Fe.bind(Ai,jt)}}return jt}function ad(D,H){D.ambientLightColor.needsUpdate=H,D.lightProbe.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function od(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,H,j){let ee=be.get(D);ee.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),be.get(D.texture).__webglTexture=H,be.get(D.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:j,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let j=be.get(D);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let ld=O.createFramebuffer();this.setRenderTarget=function(D,H=0,j=0){w=D,S=H,E=j;let ee=!0,X=null,me=!1,we=!1;if(D){let Ie=be.get(D);if(Ie.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)ze.setupRenderTarget(D);else if(Ie.__hasExternalTextures)ze.rebindTextures(D,be.get(D.texture).__webglTexture,be.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ke=D.depthTexture;if(Ie.__boundDepthTexture!==ke){if(ke!==null&&be.has(ke)&&(D.width!==ke.image.width||D.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(D)}}let He=D.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);let We=be.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(We[H])?X=We[H][j]:X=We[H],me=!0):D.samples>0&&ze.useMultisampledRTT(D)===!1?X=be.get(D).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[j]:X=We,A.copy(D.viewport),C.copy(D.scissor),I=D.scissorTest}else A.copy($).multiplyScalar(B).floor(),C.copy(te).multiplyScalar(B).floor(),I=K;if(j!==0&&(X=ld),ye.bindFramebuffer(O.FRAMEBUFFER,X)&&ee&&ye.drawBuffers(D,X),ye.viewport(A),ye.scissor(C),ye.setScissorTest(I),me){let Ie=be.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,j)}else if(we){let Ie=H;for(let He=0;He<D.textures.length;He++){let We=be.get(D.textures[He]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+He,We.__webglTexture,j,Ie)}}else if(D!==null&&j!==0){let Ie=be.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(D,H,j,ee,X,me,we,Ue=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=be.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){ye.bindFramebuffer(O.FRAMEBUFFER,Ie);try{let He=D.textures[Ue],We=He.format,ke=He.type;if(!Ae.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-ee&&j>=0&&j<=D.height-X&&(D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ue),O.readPixels(H,j,ee,X,Ee.convert(We),Ee.convert(ke),me))}finally{let He=w!==null?be.get(w).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(D,H,j,ee,X,me,we,Ue=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=be.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie)if(H>=0&&H<=D.width-ee&&j>=0&&j<=D.height-X){ye.bindFramebuffer(O.FRAMEBUFFER,Ie);let He=D.textures[Ue],We=He.format,ke=He.type;if(!Ae.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ue),O.readPixels(H,j,ee,X,Ee.convert(We),Ee.convert(ke),0);let ut=w!==null?be.get(w).__webglFramebuffer:null;ye.bindFramebuffer(O.FRAMEBUFFER,ut);let Mt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ku(O,Mt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.deleteBuffer(je),O.deleteSync(Mt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,j=0){let ee=Math.pow(2,-j),X=Math.floor(D.image.width*ee),me=Math.floor(D.image.height*ee),we=H!==null?H.x:0,Ue=H!==null?H.y:0;ze.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,we,Ue,X,me),ye.unbindTexture()};let cd=O.createFramebuffer(),hd=O.createFramebuffer();this.copyTextureToTexture=function(D,H,j=null,ee=null,X=0,me=null){me===null&&(X!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=X,X=0):me=0);let we,Ue,Ie,He,We,ke,je,ut,Mt,pt=D.isCompressedTexture?D.mipmaps[me]:D.image;if(j!==null)we=j.max.x-j.min.x,Ue=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,We=j.min.y,ke=j.isBox3?j.min.z:0;else{let hn=Math.pow(2,-X);we=Math.floor(pt.width*hn),Ue=Math.floor(pt.height*hn),D.isDataArrayTexture?Ie=pt.depth:D.isData3DTexture?Ie=Math.floor(pt.depth*hn):Ie=1,He=0,We=0,ke=0}ee!==null?(je=ee.x,ut=ee.y,Mt=ee.z):(je=0,ut=0,Mt=0);let dt=Ee.convert(H.format),Ve=Ee.convert(H.type),_t;H.isData3DTexture?(ze.setTexture3D(H,0),_t=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ze.setTexture2DArray(H,0),_t=O.TEXTURE_2D_ARRAY):(ze.setTexture2D(H,0),_t=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let st=O.getParameter(O.UNPACK_ROW_LENGTH),jt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),nr=O.getParameter(O.UNPACK_SKIP_PIXELS),Qt=O.getParameter(O.UNPACK_SKIP_ROWS),Xr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,pt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,We),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ke);let vt=D.isDataArrayTexture||D.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let hn=be.get(D),Ht=be.get(H),Zt=be.get(hn.__renderTarget),wl=be.get(Ht.__renderTarget);ye.bindFramebuffer(O.READ_FRAMEBUFFER,Zt.__webglFramebuffer),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let Ai=0;Ai<Ie;Ai++)vt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,be.get(D).__webglTexture,X,ke+Ai),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,be.get(H).__webglTexture,me,Mt+Ai)),O.blitFramebuffer(He,We,we,Ue,je,ut,we,Ue,O.DEPTH_BUFFER_BIT,O.NEAREST);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||D.isRenderTargetTexture||be.has(D)){let hn=be.get(D),Ht=be.get(H);ye.bindFramebuffer(O.READ_FRAMEBUFFER,cd),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,hd);for(let Zt=0;Zt<Ie;Zt++)vt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hn.__webglTexture,X,ke+Zt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hn.__webglTexture,X),cn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.__webglTexture,me,Mt+Zt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ht.__webglTexture,me),X!==0?O.blitFramebuffer(He,We,we,Ue,je,ut,we,Ue,O.COLOR_BUFFER_BIT,O.NEAREST):cn?O.copyTexSubImage3D(_t,me,je,ut,Mt+Zt,He,We,we,Ue):O.copyTexSubImage2D(_t,me,je,ut,He,We,we,Ue);ye.bindFramebuffer(O.READ_FRAMEBUFFER,null),ye.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else cn?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(_t,me,je,ut,Mt,we,Ue,Ie,dt,Ve,pt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(_t,me,je,ut,Mt,we,Ue,Ie,dt,pt.data):O.texSubImage3D(_t,me,je,ut,Mt,we,Ue,Ie,dt,Ve,pt):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,je,ut,we,Ue,dt,Ve,pt.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,je,ut,pt.width,pt.height,dt,pt.data):O.texSubImage2D(O.TEXTURE_2D,me,je,ut,we,Ue,dt,Ve,pt);O.pixelStorei(O.UNPACK_ROW_LENGTH,st),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,jt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,nr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xr),me===0&&H.generateMipmaps&&O.generateMipmap(_t),ye.unbindTexture()},this.initRenderTarget=function(D){be.get(D).__webglFramebuffer===void 0&&ze.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ze.setTextureCube(D,0):D.isData3DTexture?ze.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ze.setTexture2DArray(D,0):ze.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){S=0,E=0,w=null,ye.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function Kc(i,e,t=1){let n=Math.min((i<e?1.12:.755)*i,1.67*e)*t,r=Math.atan(.262/.559)-Math.atan(.148*e/n);return{p:new V(0,.284,.94),q:new Jt().setFromAxisAngle(new V(1,0,0),-r),f:n}}var sl=class{constructor(e,t){this.w=e,this.h=t,this.zoom=1}register(e){this.raw=e}camera(e){if(this.raw)return{...this.raw,f:e};if(e>0)throw Error("Missing plane pose");return Kc(this.w,this.h,this.zoom)}};function Sf(i){let e=i.length;for(let t=0;t<e;t++){for(let r=t+1;r<e;r++)Math.abs(i[r][t])>Math.abs(i[t][t])&&([i[t],i[r]]=[i[r],i[t]]);let n=i[t][t];if(Math.abs(n)<1e-10)return null;for(let r=t;r<=e;r++)i[t][r]/=n;for(let r=0;r<e;r++)if(r!==t){let a=i[r][t];for(let s=t;s<=e;s++)i[r][s]-=a*i[t][s]}}return i.map(t=>t[e])}function Ji(i,e){return Math.max(i,e)*.79}function Hs(i,e,t,n,r){let a=Ji(e,t),s=[],o=[],l=[],c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let v=0;v<4;v++){let[b,S]=c[v].map(M=>M*n/2),E=(i[v].x-e/2)/a,w=(t/2-i[v].y)/a;o.push(new V(b,0,S)),l.push(E,w),s.push([b,S,1,0,0,0,-E*b,-E*S,E],[0,0,0,b,S,1,-w*b,-w*S,w])}let h=Sf(s);if(!h)return null;let u=new V(h[0],h[3],-h[6]),f=new V(h[1],h[4],-h[7]),p=2/(u.length()+f.length()),x=f.clone().cross(u).normalize();f.crossVectors(u,x).normalize(),u.normalize();let m=new Jt().setFromRotationMatrix(new it().makeBasis(u,x,f)),g=new V(h[2]*p,h[5]*p,-p);function d(v,b){let S=[];for(let E of o){let w=E.clone().applyQuaternion(v).add(b);S.push(-w.x/w.z,-w.y/w.z)}return S}function _(v){return[new Jt().setFromEuler(new rn(...v.slice(3))).multiply(m),g.clone().add(new V(...v.slice(0,3)))]}for(let v=0;v<6;v++){let b=d(m,g),S=b.map((A,C)=>l[C]-A),E=Array.from({length:6},(A,C)=>{let I=Array(6).fill(0);return I[C]=1e-5,d(..._(I)).map((L,R)=>(L-b[R])*1e5)}),w=Sf(E.map((A,C)=>[...E,S].map((I,L)=>A.reduce((R,U,z)=>R+U*I[z],C===L?1e-6:0))));if(!w)return null;let[M,T]=_(w);m.copy(M),g.copy(T)}let y=Math.hypot(...d(m,g).map((v,b)=>v-l[b]))*a/2;return m.invert(),g.negate().applyQuaternion(m),g.y-=r,g.y>.065&&g.length()<5&&y<Math.max(5,e*.035)?{p:g,q:m,error:y}:null}var Cf=()=>new Yt.default.matrix_t(3,3,Yt.default.F64_t|Yt.default.C1_t),wf=()=>{let i=Cf();return i.data.set([1,0,0,0,1,0,0,0,1]),i},Tf=(i,e)=>new Yt.default.matrix_t(i,e,Yt.default.U8C1_t);function Ef(i,e){let t=new Yt.default.pyramid_t(4);return t.allocate(i,e,Yt.default.U8C1_t),t}function Jc(i,e,t){let n=i.data,r=n[6]*e+n[7]*t+n[8];return{x:(n[0]*e+n[1]*t+n[2])/r,y:(n[3]*e+n[4]*t+n[5])/r}}function $c(i,e){let t=Kc(i,e),n=Ji(i,e),r=t.q.clone().invert();return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,s])=>{let o=new V(.34*a,0,.34*s).sub(t.p).applyQuaternion(r);return{x:i/2-n*o.x/o.z,y:e/2+n*o.y/o.z}})}function Rf(i,e,t){return i.every((n,r)=>{let a=i[(r+1)%4],s=a.x-n.x,o=a.y-n.y;return s*(t-n.y)-o*(e-n.x)>6*Math.hypot(s,o)})}function g_(i,e){let t=i.cols,n=i.rows,r=i.data,a=new Map;for(let s=14;s<n-14;s+=2)for(let o=14;o<t-14;o+=2){let l=s*t+o;if(Math.abs(r[l+1]-r[l-1])+Math.abs(r[l+t]-r[l-t])<18||!Rf(e,o,s))continue;let c=0,h=0,u=0;for(let x=-2;x<=2;x++)for(let m=-2;m<=2;m++){let g=l+x*t+m,d=r[g+1]-r[g-1],_=r[g+t]-r[g-t];c+=d*d,h+=_*_,u+=d*_}let f=(c+h-Math.hypot(c-h,2*u))*.5,p=(o>>4)+128*(s>>4);f>2400&&f>(a.get(p)?.score||0)&&a.set(p,{x:o,y:s,score:f})}return[...a.values()].sort((s,o)=>o.score-s.score).slice(0,180)}function Af(i){let e=i.map(n=>n.x),t=i.map(n=>n.y);return[Math.max(...e)-Math.min(...e),Math.max(...t)-Math.min(...t)]}function x_(i,e,t,n,r,a,s){let o=0,l=0,c=0,h=0,u=0,f=n*s+t,p=Math.round(a)*s+Math.round(r);for(let m=-4;m<=4;m++)for(let g=-4;g<=4;g++){let d=m*s+g,_=i[f+d],y=e[p+d];o+=_,l+=y,c+=_*_,h+=y*y,u+=_*y}let x=u-o*l/81;return x>0&&x*x>.52*(c-o*o/81)*(h-l*l/81)}var al=class{constructor(e,t,n){let{width:r,height:a}=e;if(this.w=r,this.h=a,this.side=n,this.corners=t,this.home=Hs(t,r,a,n,0),!this.home||!Rf(t,t.reduce((l,c)=>l+c.x,0)/4,t.reduce((l,c)=>l+c.y,0)/4))throw Error("\u8BF7\u4ECE\u5DE6\u4E0A\u5F00\u59CB\uFF0C\u987A\u65F6\u9488\u6807\u51FA\u5E73\u6574\u7684\u6B63\u65B9\u5F62");this.src=Ef(r,a),this.dst=Ef(r,a),this.raw=Tf(r,a),Yt.default.imgproc.grayscale(e.data,r,a,this.src.data[0]),this.src.build(this.src.data[0]);let s=g_(this.src.data[0],t),o=s.length;if(this.extent=Af(s),o<20||this.extent[0]<r*.19||this.extent[1]<a*.12)throw Error("\u684C\u9762\u7EB9\u7406\u4E0D\u8DB3\uFF0C\u8BF7\u6362\u6709\u7EC6\u8282\u7684\u684C\u57AB\u6216\u4F7F\u7528\u5B9A\u4F4D\u5361");this.features=s,this.xy=Float32Array.from(s.flatMap(l=>[l.x,l.y])),this.uv=new Float32Array(o*2),this.ok=new Uint8Array(o),this.inliers=Tf(o,1),this.kernel=new Yt.default.motion_model.homography2d,this.H=wf(),this.missing=0}track(e){if(e.width!==this.w||e.height!==this.h)return null;Yt.default.imgproc.grayscale(e.data,this.w,this.h,this.raw);let t=this.match(this.missing&&this.missing%3===0?wf():this.H);return t?this.missing=0:this.missing++,t}match(e){let{src:t,dst:n,w:r,h:a,features:s,xy:o,uv:l,ok:c}=this;Yt.default.imgproc.warp_perspective(this.raw,n.data[0],e,0),n.build(n.data[0]),Yt.default.optical_flow_lk.track(t,n,o,l,s.length,15,18,c,.02,2e-4);let h=[],u=[];for(let E=0;E<s.length;E++)if(c[E]){let w=l[2*E],M=l[2*E+1],T=s[E];if(!x_(t.data[0].data,n.data[0].data,T.x,T.y,w,M,r))continue;let A=Jc(e,w,M);if(A.x<6||A.y<6||A.x>r-6||A.y>a-6)continue;h.push(T),u.push(A)}if(h.length<8)return null;let f=Cf();if(!Yt.default.motion_estimator.ransac(new Yt.default.ransac_params_t(4,2,.5,.995),this.kernel,h,u,h.length,f,this.inliers,160))return null;let p=[],x=[];for(let E=0;E<h.length;E++)this.inliers.data[E]&&(p.push(h[E]),x.push(u[E]));if(p.length<Math.max(7,h.length*.42,s.length*.07)||Af(p).some((E,w)=>E<this.extent[w]*.2)||!this.kernel.run(p,x,f,p.length))return null;let g=this.corners.map(({x:E,y:w})=>Jc(f,E,w)),d=Hs(g,r,a,this.side,0);if(!d||d.error>Math.max(5,this.home.error+3))return null;let _=this.home.p.clone().negate().applyQuaternion(this.home.q.clone().invert()),y=Ji(r,a),v=Jc(f,r/2-y*_.x/_.z,a/2+y*_.y/_.z),b=d.p.clone().negate().applyQuaternion(d.q.clone().invert()),S=new V(b.x+(v.x-r/2)*b.z/y,b.y-(v.y-a/2)*b.z/y,0);return d.p.add(S.applyQuaternion(d.q)),this.H=f,{...d,count:p.length}}};var $f=vh(Lf(),1);var Bn=(i,e,t)=>Math.max(e,Math.min(i,t));function ri(i,e){let t=(e-i.o[1])/i.d[1];return t>0&&t<8?{x:i.o[0]+t*i.d[0],z:i.o[2]+t*i.d[2]}:null}function ol(i){i.h=i.face===0?.0225:.011,i.w=i.turn%2?i.face===0?.011:.0225:.0165,i.l=i.turn%2?.0165:i.face===0?.011:.0225}var ll=(i,e)=>Math.abs(i.x-e.x)<i.w+e.w-1e-5&&Math.abs(i.z-e.z)<i.l+e.l-1e-5,__=(i,e)=>ll(i,e)&&Math.abs(i.y-e.y)<i.h+e.h-1e-5,Df=i=>{i.x=Bn(i.x,i.w-.414,.414-i.w),i.z=Bn(i.z,i.l-.414,.414-i.l)};function v_(i){let e=Math.hypot(Math.max(0,Math.abs(i.x)-i.w),Math.max(0,Math.abs(i.z)-i.l));return e<.039?.028:e<.08?.006:8e-4}function y_(i,e,t){let n=0,r=8;for(let a=0;a<3;a++){let s=[i.x,i.y,i.z][a]-e.o[a],o=[i.w,i.h,i.l][a]+t,l=e.d[a];if(Math.abs(l)<1e-7){if(Math.abs(s)>o)return 1/0;continue}let c=(s-o)/l,h=(s+o)/l;if(n=Math.max(n,Math.min(c,h)),r=Math.min(r,Math.max(c,h)),n>r)return 1/0}return n}var cl=class{constructor(){this.reset()}reset(){this.tiles=[],this.grips=new Map,this.selected=[],this.tracks=[],this.four=!1,this.note="",this.sound="",this.count=0,this.serial=0,this.idle=!0;let e=Array.from({length:144},(t,n)=>n<136?1+n%34:n-101);for(let t=143;t;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}for(let t=0;t<4;t++)for(let n=0;n<18;n++)for(let r=0;r<2;r++){let a=(n-8.5)*.034-.067,s=.272,o={id:e.pop(),n:this.tiles.length,turn:t,face:1,x:[a,s,-a,-s][t],z:[s,-a,-s,a][t],y:.0118+r*.022,vx:0,vy:0,vz:0,owner:null};ol(o),this.tiles.push(o)}}sit(){this.reset();for(let e=0;e<4;e++){let t=this.tiles.slice(36*e,36*e+36),n=(a,s,o,l,c)=>{a.x=[s,o,-s,-o][e],a.z=[o,-s,-o,s][e],a.y=l,a.face=c,ol(a)};for(let a=0;a<22;a++)n(t[a],(Math.floor(a/2)-5)*.034-.064,.272,.0118+a%2*.022,1);t.slice(22,35).sort((a,s)=>a.id-s.id).forEach((a,s)=>n(a,(s-6)*.034,.37,.0233,0)),n(t[35],.029,.126,.0118,-1)}}pick(e,t=.007){if(!e||e.d[1]>=-.001)return null;for(let n of[0,t]){let r=1/0,a=null;for(let s of this.tiles){let o=y_(s,e,n);o<r&&(r=o,a=s)}if(a)return a.owner===null?a:null}return null}quartet(e){let t=e.turn%2?"z":"x",n=t==="z"?"x":"z",r=this.tiles.filter(o=>o.owner===null&&o.turn===e.turn&&o.face===e.face&&e.face!==0&&Math.abs(e[n]-o[n])<.004),a=o=>r.filter(l=>Math.abs(l[t]-o)<.003).sort((l,c)=>c.y-l.y).slice(0,2),s=a(e[t]);for(let o of[1,-1]){let l=a(e[t]+o*.034);if(s.length===2&&l.length===2&&Math.abs(s[0].y-l[0].y)<.003&&[s,l].every(c=>Math.abs(c[0].y-c[1].y-.022)<.003))return s.concat(l)}return[]}choose(e){return this.grips.size?(this.note="\u8BF7\u5148\u653E\u4E0B\u624B\u91CC\u7684\u724C",!1):(this.four=e,this.note=e?"\u56DB\u5F20 \xB7 \u53EA\u6293\u4E24\u58A9\u5B8C\u6574\u7684\u724C":"\u5355\u5F20 \xB7 \u6BCF\u6B21\u53EA\u6293\u4E00\u5F20",!0)}grab(e,t,n=this.four){if(this.grips.has(e))return!1;let r=this.pick(t);if(!r)return this.grips.size||(this.selected=[]),!1;for(let u of this.tiles)u.owner===null&&ll(r,u)&&Math.abs(u.x-r.x)<.006&&Math.abs(u.z-r.z)<.006&&u.y>r.y&&(r=u);let a=n?this.quartet(r):[r];if(!a.length)return this.grips.size||(this.selected=[]),this.note="\u56DB\u5F20\u9700\u8981\u76F8\u90BB\u7684\u4E24\u58A9\u5B8C\u6574\u724C",!1;let s=a.reduce((u,f)=>u+f.x,0)/a.length,o=a.reduce((u,f)=>u+f.z,0)/a.length,l=r.y,c=ri(t,l);if(!c)return!1;for(let u of a)u.transition=null,u.owner=e,u.vx=u.vy=u.vz=0;let h={order:++this.serial,group:a,x:s,z:o,initial:ri(t,.0233),dx:s-c.x,dz:o-c.z,plane:l,vx:0,vz:0,tx:s,tz:o,height:.061};return this.grips.set(e,h),this.selected=a,this.count++,this.sound="grab",this.note=a.length===4?"\u5DF2\u6293\u56DB\u5F20":"\u5DF2\u6293\u4E00\u5F20",this.layout(h,!1),this.idle=!1,!0}layout(e,t){let n=e.group,r=n[0].turn;if(e.offsets=n.map((a,s)=>{let o=t?(s-(n.length-1)/2)*.034:n.length===4?s<2?-.017:.017:0;return{x:r%2?0:o,z:r%2?o:0,y:!t&&n.length===4&&s%2===0?.022:0}}),!t&&n.length===4&&n[0][r%2?"z":"x"]>n[2][r%2?"z":"x"])for(let a of e.offsets)a.x*=-1,a.z*=-1}move(e,t,n){let r=this.grips.get(e);if(!r)return;let a=ri(t,.0233),s=a&&r.initial&&Math.hypot(a.x-r.initial.x,a.z-r.initial.z)>.026;if(r.dock=!!(s&&a.z>(r.dock?.303:.323)&&a.z<.56&&Math.abs(a.x)<.43),r.dock&&(r.rackX=a.x),!Number.isFinite(n)){let h=ri(t,r.plane);h&&(r.tx=h.x+r.dx,r.tz=h.z+r.dz);return}let o=r.group[0],l=o.h+r.offsets[0].y;r.height=Bn(n,.048,.21);let c=ri(t,r.height+l);if(c){if(c.z>.414-o.l&&t.d[2]<-.05){let h=(.414-o.l-t.o[2])/t.d[2];h>0&&(r.height=Bn(t.o[1]+t.d[1]*h-l,.016,.21),c={x:t.o[0]+t.d[0]*h,z:.414-o.l})}r.tx=c.x-r.offsets[0].x,r.tz=c.z-r.offsets[0].z}}carry(e,t,n=!1){let r=.414,a=.414;e.group.forEach((h,u)=>{r=Math.min(r,.414-h.w-Math.abs(e.offsets[u].x)),a=Math.min(a,.414-h.l-Math.abs(e.offsets[u].z))});let s=Bn(e.tx,-r,r)-e.x,o=Bn(e.tz,-a,a)-e.z,l=n?1:Math.min(1-Math.exp(-t*35),t*2.8/(Math.hypot(s,o)||1));e.x=Bn(e.x+l*s,-r,r),e.z=Bn(e.z+l*o,-a,a),n||(e.vx=.8*e.vx+.2*l*s/t,e.vz=.8*e.vz+.2*l*o/t);let c=e.height;e.group.forEach((h,u)=>{let f=e.offsets[u];h.x=e.x+f.x,h.z=e.z+f.z;for(let p of this.tiles)p.owner!==h.owner&&ll(h,p)&&(p.owner===null||this.grips.get(p.owner)?.order<e.order||!e.order)&&(c=Math.max(c,p.y+p.h+.001-f.y))}),e.group.forEach((h,u)=>{h.y=c+e.offsets[u].y+h.h})}rackSpace(e,t){let n=[];for(let r of[.37,.337])for(let a=-11;a<=12-e.length;a++){let s=(a+(e.length-1)/2)*.034;this.tiles.some(o=>!e.includes(o)&&Math.abs(o.z-r)<o.l+.011&&Math.abs(o.x-s)<.017*e.length+o.w-45e-5)||n.push({x:s,z:r,cost:Math.abs(s-t)+(r===.37?0:1)})}return n.sort((r,a)=>r.cost-a.cost)[0]}action(e,t){if(t===void 0&&this.grips.size>1)return this.note="\u8BF7\u5148\u653E\u4E0B\u4E00\u624B\u724C",!1;if(!["stand","flip","out"].includes(e))return!1;let n=t!==void 0?this.grips.get(t):[...this.grips.values()].at(-1),r=n?.group||this.selected;if(!r.length||!n&&r.some(l=>l.owner!==null))return this.note="\u5148\u70B9\u9009\u6216\u6293\u8D77\u9EBB\u5C06",!1;if(e==="out"&&r.length!==1)return this.note="\u51FA\u724C\u8BF7\u5355\u72EC\u9009\u4E00\u5F20",!1;let a=e==="stand"&&t===void 0,s=a&&this.rackSpace(r,n?.rackX??n?.x??r[0].x);if(a&&!s)return this.note="\u9762\u524D\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u7406\u724C",!1;let o=n||{group:r,x:0,z:0,height:.05};if(!n){for(let l of r)o.x+=l.x/r.length,o.z+=l.z/r.length,l.owner="action";o.tx=o.x,o.tz=o.z}for(let l of r)l.transition={x:l.x,y:l.y,z:l.z,face:l.face,turn:l.turn,time:0,duration:n&&e!=="out"?.145:.24},l.face=e==="stand"?0:e==="flip"&&l.face===-1?1:-1,l.turn=0,ol(l);if(this.layout(o,!0),a&&(o.tx=s.x,o.tz=s.z,o.height=.05),e==="out"){o.tx=0,o.tz=.137,o.height=.078;for(let l=0;l<12;l++){let c=Math.ceil(l/2)*.035*(l%2?-1:1);if(!this.tiles.some(h=>!r.includes(h)&&Math.abs(h.z-o.tz)<.023+h.l&&Math.abs(h.x-c)<r.length*.017+h.w)){o.tx=c;break}}}if(this.carry(o,.016,!0),!n||e==="out"||a){n&&this.grips.delete(r[0].owner);for(let l of r)l.owner=null,l.vx=l.vy=l.vz=0}return e==="out"&&(this.selected=[]),this.note={stand:"\u5DF2\u7ACB\u724C",flip:"\u5DF2\u7FFB\u724C",out:"\u5DF2\u51FA\u724C"}[e],this.idle=!1,!0}release(e,t=!0){let n=this.grips.get(e);if(n){if(this.selected=n.group,t&&n.dock){let r=this.rackSpace(n.group,n.rackX);if(r){for(let a of n.group)a.transition={x:a.x,y:a.y,z:a.z,turn:a.turn,face:a.face,time:0,duration:.17},a.face=0,a.turn=0,ol(a);this.layout(n,!0),n.tx=r.x,n.tz=r.z,n.height=.045,this.note="\u5DF2\u6446\u5230\u9762\u524D"}else this.note="\u9762\u524D\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u70B9\u7ACB\u724C\u91CD\u8BD5"}else{let r=n.group[0],a=.017,s=0,o=0;for(let l of this.tiles)if(l.owner===null&&l.face!==0&&r.face!==0){let c=Math.hypot(l.x-r.x,l.z-r.z);c<a&&(a=c,s=l.x-r.x,o=l.z-r.z)}n.tx=n.x+s,n.tz=n.z+o}this.carry(n,.01,!0);for(let r of n.group)r.owner=null,r.vx=r.vz=r.vy=0;this.grips.delete(e),this.idle=!1}}push(e,t,n){if(!t||!e||e.y<-.015||e.y>.1)return;let r=e.x-t.x,a=e.z-t.z,s=Math.hypot(r,a);if(!(s<.002||s>.068))for(let o of this.tiles){if(o.owner!==null||Math.abs(o.y-e.y)>o.h+n)continue;let l=o.x-e.x,c=o.z-e.z;Math.hypot(Math.max(0,Math.abs(l)-o.w),Math.max(0,Math.abs(c)-o.l))>n||l*r+c*a<0||(o.vx=Bn(r*10,-.32,.32),o.vz=Bn(a*10,-.32,.32),this.idle=!1)}}visual(e,t){let n=e.transition;if(!n)return e;if(n.time+=t,n.time>=n.duration)return e.transition=null,e;let r=n.time/n.duration,a=r*r*(3-2*r),s=Math.sin(Math.PI*r);return{x:n.x+(e.x-n.x)*a,y:n.y+(e.y-n.y)*a+.057*s,z:n.z+(e.z-n.z)*a,face:n.face+(e.face-n.face)*a,turn:e.turn+((n.turn-e.turn+6)%4-2)*(1-a)}}step(e){if(this.idle&&!this.grips.size)return;let t=Math.max(1,Math.ceil(Math.min(.07,e)*100)),n=Math.max(1e-4,Math.min(.07,e)/t);for(let r=0;r<t;r++){for(let o of this.grips.values())this.carry(o,n);let a=!1,s=this.tiles.slice().sort((o,l)=>o.y-l.y);for(let o of s){if(o.owner!==null)continue;let l=o.y;o.x+=o.vx*n,o.z+=o.vz*n,Df(o);let c=v_(o);for(let h of s)if(!(h===o||!ll(o,h))){if(h.y+h.h<=l-o.h+.001)c=Math.max(c,h.y+h.h);else if(__(o,h)){let u=o.x-h.x,f=o.z-h.z,p=o.w+h.w-Math.abs(u),x=o.l+h.l-Math.abs(f);p<x?(o.x+=Math.sign(u||1)*p,o.vx*=-.13):(o.z+=Math.sign(f||1)*x,o.vz*=-.13),Df(o),this.sound="hit"}}if(o.vy=Math.max(-2,o.vy-9.81*n),o.y+=o.vy*n,o.y<=c+o.h){o.vy<-.32&&(this.sound=c>.01?"hit":"drop"),o.y=c+o.h,o.vy=0;let h=Math.exp(-n*16);o.vx*=h,o.vz*=h,Math.hypot(o.vx,o.vz)<.007&&(o.vx=o.vz=0)}(Math.abs(l-o.y)>1e-6||o.vx||o.vz||o.vy)&&(a=!0)}this.idle=!a&&!this.grips.size}}};var Ws=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),b_=(i,e)=>({x:(i.x+e.x)/2,y:(i.y+e.y)/2}),M_=i=>Math.atan2(Math.sin(i),Math.cos(i)),S_=(i,e)=>({o:i.o,d:i.d.map((t,n)=>(t+e.d[n])/2)}),Uf=i=>Math.atan2(i[5].y-i[17].y,i[5].x-i[17].x);function w_(i,e){let t=i.p[0],n=e.p[0];return Math.hypot(t.x+i.vx-n.x,t.y+i.vy-n.y)/Math.max(i.span,e.span)+(i.side&&e.side&&i.side!==e.side?1.25:0)}var hl=class extends cl{expire(e){this.tracks=this.tracks.filter(t=>e-t.time<.31?!0:(this.release(t.key,!1),!1))}observe(e,t){this.expire(t);for(let o of e)o.span=(Ws(o.p[0],o.p[9])+Ws(o.p[5],o.p[17]))/2;let n=e.filter(o=>o.span>10&&o.p.length===21).slice(0,2),r=[];for(let o of this.tracks)for(let l of n)r.push({t:o,h:l,c:w_(o,l)});let a=new Set,s=new Set;for(let{t:o,h:l,c}of r.sort((h,u)=>h.c-u.c))c>2.2||a.has(o)||s.has(l)||(a.add(o),s.add(l),this.update(o,l,t));for(let o of n)if(!s.has(o)&&this.tracks.length<2){let l={key:++this.serial,side:o.side,p:o.p,close:0,open:0,pinched:!1,vx:0,vy:0};this.tracks.push(l),this.update(l,o,t)}}update(e,t,n){let{p:r,r:a,span:s}=t,o=e.key;e.vx=r[0].x-e.p[0].x,e.vy=r[0].y-e.p[0].y,e.sample=t,e.time=n,e.span=s,e.p=r;let l=S_(a[4],a[8]),c=Ws(r[4],r[8])/s;e.cursor=b_(r[4],r[8]),e.aim=l,e.close=c<.42?e.close+1:0,e.open=c>.58?e.open+1:0;let h=[r[4].depth,r[8].depth].filter(g=>g>.08&&g<3),u=h.length?Math.min(...h):0,f=u?l.o[1]+l.d[1]*u:null;if(!e.pinched&&e.close>=2){e.pinched=!0,e.startAngle=Uf(r),e.startSpan=s,e.rotated=!1;let g=this.pick(l);(f===null||Math.abs(f-(g?.y||0))<.16)&&this.grab(o,l)}e.pinched&&e.open>=2&&(this.release(o),e.pinched=!1,e.blockPushUntil=n+.4);let p=this.grips.get(o);if(p&&e.open===0){let g=M_(Uf(r)-e.startAngle);Math.abs(g)<.35&&(e.rotated=!1),!e.rotated&&Math.abs(g)>1.02&&(this.action(g>0?"stand":"flip",o),e.rotated=!0);let d=f===null?.064+.25*(s/e.startSpan-1):f-.012;this.move(o,l,d)}let x=(g,d)=>{let _=a[g],y=r[g].depth;if(y>.08&&y<3)return{x:_.o[0]+_.d[0]*y,y:_.o[1]+_.d[1]*y,z:_.o[2]+_.d[2]*y};let v=ri(_,d);return v&&{...v,y:d}},m=[x(4,.027),x(8,.027),x(9,.066)];if(t.estimated)for(let[g,d]of[4,8,9].entries()){let _=t.estimated[d],y=a[d],v=y.o[1]+y.d[1]*_;v>-.012&&v<.077&&(m[g]={x:y.o[0]+y.d[0]*_,y:v,z:y.o[2]+y.d[2]*_,near:!0})}if(!e.pinched&&c>.75&&e.tips&&n>(e.blockPushUntil||0)){let g=Ws(r[8],r[0])>1.5*s&&Ws(r[12],r[0])<1.32*s;g&&m.forEach((d,_)=>{(r[[4,8,9][_]].depth||d?.near&&e.tips[_]?.near||g&&_===1)&&this.push(d,e.tips[_],_===2?.031:.009)})}e.tips=m,e.target=p?p.group[0]:this.pick(l)}};var zn=i=>Math.max(0,Math.min(1,i));function Qc(i){return i.sort((e,t)=>e-t)[Math.floor(i.length/2)]}function T_(i,e,t,n,r){let a=[],s=[],o=[],l=Math.max(1,Math.round(r*.038)),c={x:(n[0].x+n[9].x)*.5,y:(n[0].y+n[9].y)*.5};for(let h of[c,...[1,2,3,5,6,7,9,10,13,14,17,18].map(u=>n[u])])for(let u=Math.round(h.y)-l;u<=h.y+l;u+=l)for(let f=Math.round(h.x)-l;f<=h.x+l;f+=l){if(f<0||f>=e||u<0||u>=t)continue;let p=(u*e+f)*4,x=i[p],m=i[p+1],g=i[p+2],d=(x+m+g)/3;if(d<16||d>249)continue;let _=180/(d+65);a.push((x-m)*_),s.push((x-g)*_),o.push(d)}return a.length<8?null:{red:Qc(a),blue:Qc(s),lum:Qc(o)}}function Nf(i,e,t,n,r,a,s,o){let l=T_(i,e,t,n,r);if(s.fill(0),!l||r<8)return!1;let{prior:c,score:h,queue:u,seen:f}=o;c.fill(0),h.fill(0),f.fill(0);let p=e,x=t,m=0,g=0;function d(w,M,T,A){let C=M.x-w.x,I=M.y-w.y,L=C*C+I*I||1,R=Math.max(T,A)*1.9,U=Math.max(0,Math.floor(Math.min(w.x,M.x)-R)),z=Math.min(e-1,Math.ceil(Math.max(w.x,M.x)+R)),B=Math.max(0,Math.floor(Math.min(w.y,M.y)-R)),G=Math.min(t-1,Math.ceil(Math.max(w.y,M.y)+R));p=Math.min(p,U),m=Math.max(m,z),x=Math.min(x,B),g=Math.max(g,G);for(let J=B;J<=G;J++)for(let $=U;$<=z;$++){let te=zn((($-w.x)*C+(J-w.y)*I)/L),K=$-w.x-te*C,Z=J-w.y-te*I,re=T+(A-T)*te,Y=1-(K*K+Z*Z)/(re*re*3.5),q=J*e+$;Y>c[q]&&(c[q]=Y)}}let _=n[0],y={x:(_.x+n[9].x)*.5,y:(_.y+n[9].y)*.5},v=_.x-n[9].x,b=_.y-n[9].y;d(_,{x:_.x+v*3,y:_.y+b*3},r*.32,r*.58),d(_,y,r*.34,r*.48),d(n[2],n[5],r*.205,r*.235),d(n[2],y,r*.24,r*.33),d(n[1],n[17],r*.24,r*.19);for(let w=0;w<5;w++){let M=1+4*w;d(y,n[M],r*.35,r*.18);let T=r*[.15,.116,.116,.105,.097][w];for(let A=0;A<3;A++)d(n[M+A],n[M+A+1],T*(1.15-.08*A),T*(1.04-.09*A))}let S=0,E=Math.hypot(l.red,l.blue);for(let w=x;w<=g;w++)for(let M=p;M<=m;M++){let T=w*e+M,A=T*4,C=c[T];if(C<=0)continue;let I=i[A],L=i[A+1],R=i[A+2],U=(I+L+R)/3,z=180/(U+65),B=(I-L)*z,G=(I-R)*z,J=B-l.red,$=G-l.blue,te=Math.abs(B*l.blue-G*l.red)/(E+.1),K=zn((31-te)/13)*zn((l.lum+35-U)/38)*zn((128-Math.abs(B))/26),Z=Math.max(K,zn((44+E*.22-Math.sqrt(J*J+$*$))/23)),re=(B*l.red+G*l.blue)/(E+.1),Y=E>11?zn((re-Math.max(6,E*.27))/10):zn(1-Math.abs(U-l.lum)/47),q=a?Math.max(Math.abs(I-a[A]),Math.abs(L-a[A+1]),Math.abs(R-a[A+2])):100,le=zn((q-7)/13),se=Z*Y*zn((C-.035)*4)*le;h[T]=Math.round(se*255),C>.91&&se>.62&&(u[S++]=T,f[T]=1)}if(S<4)return!1;for(let w=0;w<S;w++){let M=u[w];for(let T=0;T<4;T++){let A=M+(T===0?-e:T===1?e:T===2?-1:1);!f[A]&&h[A]>54&&Math.abs(A%e-M%e)<2&&(f[A]=1,u[S++]=A)}}for(let w=0;w<S;w++){let M=u[w],T=M*4,A=(f[M-1]||0)+(f[M+1]||0)+(f[M-e]||0)+(f[M+e]||0);s[T]=i[T],s[T+1]=i[T+1],s[T+2]=i[T+2],s[T+3]=255*zn((h[M]-48)/100)*(.15+A*.2125)}return!0}function Ff(i){return{prior:new Float32Array(i),score:new Uint8Array(i),queue:new Int32Array(i),seen:new Uint8Array(i)}}function Of(i,e){let t=document.createElement("canvas"),n=t.getContext("2d",{willReadFrequently:!0,alpha:!1}),r,a,s,o=0,l=[0,1].map(()=>{let f={photo:{value:null},depth:{value:.3},contact:{value:new Le},extent:{value:new Le(1,1)}},p=new sn({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:f,vertexShader:`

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
        }`}),x=new It(new dn(2,2),p);return x.frustumCulled=!1,x.renderOrder=40,x.visible=!1,i.add(x),{mesh:x,uniforms:f}});function c(){a=null,s=null,o=0;for(let f of l)f.mesh.visible=!1}function h(f,p,x,m,g,d,_){let y=Math.min(1,896/Math.max(x,m)),v=Math.round(x*y),b=Math.round(m*y);if(t.width!==v||t.height!==b||!r){c(),t.width=v,t.height=b,r=Ff(v*b);for(let w of l)w.tex?.dispose(),w.tex=new Tr(new Uint8Array(v*b*4),v,b),w.tex.colorSpace=Dt,w.tex.magFilter=w.tex.minFilter=nn,w.uniforms.photo.value=w.tex}if(!g.length&&(!_||d<o))return;n.setTransform(v/x,0,0,b/m,0,0),p.draw(n);let S=n.getImageData(0,0,v,b).data;if(!g.length){_&&(s=a,a=S,o=d+.35);return}let E=e.quaternion.clone().invert();for(let[w,M]of g.entries()){let T=l[w],A=T.uniforms;if(M.time!==d)continue;let C=M.p.map(R=>({x:R.x*v/x,y:R.y*b/m})),I=Nf(S,v,b,C,M.span*y,_?s:null,T.tex.image.data,r);if(T.mesh.visible=I,!I)continue;T.tex.needsUpdate=!0;let L=M.target;if(M.pinched&&L&&L.owner===M.key){let R=new V(L.x,L.y,L.z).sub(e.position).applyQuaternion(E);A.depth.value=Math.max(.07,-R.z-.013);let U=.042*e.userData.f/A.depth.value;A.contact.value.set(M.cursor.x/x,M.cursor.y/m),A.extent.value.set(U/x,U/m)}else A.depth.value=.065,A.contact.value.set(-5,-5)}}function u(f,p){for(let[x,m]of l.entries())(!f[x]||p-f[x].time>.14)&&(m.mesh.visible=!1)}return{reset:c,capture:h,expire:u}}var Xs=new V;function mn(i,e,t,n,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),l=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();let c=.5*s/(s+o),h=1-Xs.angleTo(i)/l;return Math.sign(Xs[t])===1?h*c:o/(s+o)+c+c*(1-h)}var $i=class i extends fn{constructor(e=1,t=1,n=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new V,c=new V,h=new V(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,m=new V,g=.5/s;for(let d=0,_=0;d<u.length;d+=3,_+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*a,u[d+1]=h.y*Math.sign(l.y)+c.y*a,u[d+2]=h.z*Math.sign(l.z)+c.z*a,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/x)){case 0:m.set(1,0,0),p[_+0]=mn(m,c,"z","y",a,n),p[_+1]=1-mn(m,c,"y","z",a,t);break;case 1:m.set(-1,0,0),p[_+0]=1-mn(m,c,"z","y",a,n),p[_+1]=1-mn(m,c,"y","z",a,t);break;case 2:m.set(0,1,0),p[_+0]=1-mn(m,c,"x","z",a,e),p[_+1]=mn(m,c,"z","x",a,n);break;case 3:m.set(0,-1,0),p[_+0]=1-mn(m,c,"x","z",a,e),p[_+1]=1-mn(m,c,"z","x",a,n);break;case 4:m.set(0,0,1),p[_+0]=1-mn(m,c,"x","y",a,e),p[_+1]=1-mn(m,c,"y","x",a,t);break;case 5:m.set(0,0,-1),p[_+0]=mn(m,c,"x","y",a,e),p[_+1]=1-mn(m,c,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function zf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,l=new Rt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Bf(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let m=0;m<s[h].length;++m)p.push(s[h][m][f]);let x=Bf(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Bf(i){let e,t,n,r=-1,a=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let s=new e(a),o=new Bt(s,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let x=0;x<t;x++){let m=h.getComponent(f,x);o.setComponent(f+u,x,m)}}else s.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}function eh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),r=i.getAttribute("position"),a=n?n.count:r.count,s=0,o=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=o.length;_<y;_++){let v=o[_],b=i.attributes[v];l[v]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let S=i.morphAttributes[v];S&&(c[v]||(c[v]=[]),S.forEach((E,w)=>{let M=new E.array.constructor(E.count*E.itemSize);c[v][w]=new E.constructor(M,E.itemSize,E.normalized)}))}let p=e*.5,x=Math.log10(1/e),m=Math.pow(10,x),g=p*m;for(let _=0;_<a;_++){let y=n?n.getX(_):_,v="";for(let b=0,S=o.length;b<S;b++){let E=o[b],w=i.getAttribute(E),M=w.itemSize;for(let T=0;T<M;T++)v+=`${~~(w[u[T]](y)*m+g)},`}if(v in t)h.push(t[v]);else{for(let b=0,S=o.length;b<S;b++){let E=o[b],w=i.getAttribute(E),M=i.morphAttributes[E],T=w.itemSize,A=l[E],C=c[E];for(let I=0;I<T;I++){let L=u[I],R=f[I];if(A[R](s,w[L](y)),M)for(let U=0,z=M.length;U<z;U++)C[U][R](s,M[U][L](y))}}t[v]=s,h.push(s),s++}}let d=i.clone();for(let _ in i.attributes){let y=l[_];if(d.setAttribute(_,new y.constructor(y.array.slice(0,s*y.itemSize),y.itemSize,y.normalized)),_ in c)for(let v=0;v<c[_].length;v++){let b=c[_][v];d.morphAttributes[_][v]=new b.constructor(b.array.slice(0,s*b.itemSize),b.itemSize,b.normalized)}}return d.setIndex(h),d}var Pt=Math.PI,E_=Pt*2,gn=.747;function nh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Oi(n);return r.colorSpace=Dt,r.anisotropy=8,r}function Vt(i,e,t=.52,n=0,r=null){let a=new Is({color:e,roughness:t,metalness:n,map:r});return a.name=i,a}function $t(i,e,t=0,n=0,r=0,a=0){let s=new Ln;return s.name=e,s.position.set(t,n,r),s.rotation.y=a,i.add(s),s}function si(i,e,t,n=0,r=0,a=0,s=0,o=0,l=0){let c=new It(e,t);return c.position.set(n,r,a),c.rotation.set(s,o,l),c.castShadow=!t.transparent,c.receiveShadow=!0,i.add(c),c}var th=new Map;function Gt(i,e,t,n,r,a,s,o,l,c=0,h=0,u=0){let f=[t,n,r,a].join("/");return th.has(f)||th.set(f,a?eh(new $i(t,n,r,1,a)):new fn(t,n,r)),si(i,th.get(f),e,s,o,l,c,h,u)}function qs(i,e,t,n,r,a=0,s=0,o=64){return si(i,new vs(t,t,n,o),e,a,r,s)}function kf(i,e,t,n,r){return si(i,new Rs(t,n,8,72),e,0,r,0,Pt/2)}function ul(i,e,t,n=!1){let r=[],a=[],s=[];for(let c=0;c<t.length;c++){let[h,u,f]=t[c];for(let p=0;p<36;p++){let x=Math.floor(p/9),m=(x+p%9/8)*Pt/2,g=(x===0||x===3?1:-1)*(h-u)+Math.cos(m)*u,d=(x<2?1:-1)*(h-u)+Math.sin(m)*u;if(r.push(g,f,d),a.push(g+.5,.5-d),c){let _=(c-1)*36+p,y=(c-1)*36+(p+1)%36;s.push(_,_+36,y,y,_+36,y+36)}}}if(n){let c=(t.length-1)*36;for(let h=1;h<35;h++)s.push(0,h,h+1,c,c+h+1,c+h)}let l=new Rt;l.setAttribute("position",new lt(r,3)),l.setAttribute("uv",new lt(a,2)),l.setIndex(s),l.computeVertexNormals(),si(i,l,e)}function Mi(i){let e=new Map;i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert();i.traverse(n=>{if(!n.isMesh)return;let r=n.geometry.clone().applyMatrix4(new it().multiplyMatrices(t,n.matrixWorld));e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(r.index?r.toNonIndexed():r)}),i.clear();for(let[n,r]of e){let a=eh(zf(r),1e-6),s=si(i,a,n);s.name=n.name}}function A_(i,e,t){let n=11,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,a=i.createImageData(e,t);for(let s=0;s<a.data.length;s+=4){let o=(r()+r()-1)*31;a.data.set([44+o,95+o,147+o,255],s)}i.putImageData(a,0,0),i.translate(e/2,t/2),i.scale(e,t);for(let s=0;s<4;s++){let o=i.createLinearGradient(0,.41,0,.494);o.addColorStop(0,"#00204100"),o.addColorStop(1,"#00122d9a"),i.fillStyle=o,i.fillRect(-.5,.41,1,.09),i.rotate(Pt/2)}}function C_(i,e){i.translate(e/2,e/2),i.scale(e/2,e/2);let t=(n,r)=>{i.beginPath(),i.arc(0,0,n,0,E_),i.fillStyle=r,i.fill()};t(1,"#10141a"),t(.975,"#998367"),t(.965,"#202732"),t(.94,"#10151b");for(let n=0;n<4;n++){i.save(),i.translate(0,.706),i.fillStyle="#eacb98",i.textAlign="center",i.textBaseline="middle",i.font="bold 100px KaiTi,serif",i.save(),i.scale(.002,.002),i.fillText("\u6771\u5357\u897F\u5317"[n],0,0),i.restore();for(let r=-3;r<4;r++)i.fillStyle=r===0?"#ffe6ae":"#b29971",i.fillRect(.036*r-.006,.154,.012,r===0?.05:.024);i.restore(),i.rotate(Pt/2)}}function R_(){let i=nh(1024,1152,(e,t,n)=>{e.fillStyle="#fffdf1",e.fillRect(0,0,t,n);for(let r=1;r<=42;r++)e.save(),e.translate(((r-1)%8+.5)*128,(Math.floor((r-1)/8)+.5)*192),e.scale(122,140),Q.drawFace(e,r),e.restore()});return Vt("FaceInk",16777215,.4,0,i)}function I_(i){let e=new dn(.029,.0405),t=e.attributes.uv;for(let n=0;n<4;n++)t.setXY(n,((i-1)%8+t.getX(n))/8,1-(Math.floor((i-1)/8)+1-t.getY(n))/6);return e}function P_(i,e,t,n,r,a,s){let o=$t(i,e,t,.015,n);Gt(o,s,.021,.021,.021,.003,0,0,0);let l=[[0,0],[-Pt/2,0],[0,Pt/2],[0,-Pt/2],[Pt/2,0],[0,Pt]];return[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]].forEach((h,u)=>{let f=$t(o,"side");f.rotation.set(...l[u],0);for(let p of h)si(f,new Cr(u===0?.003:.00152,12),u===0||u===3?a:r,(p%3-1)*.0055,(Math.floor(p/3)-1)*.0055,.01052)}),Mi(o),o}function Vf(i=!1){let e=new Ln;e.name="Quejing";let t=$t(e,"Legs"),n=$t(e,"Body"),r=$t(e,"Console",0,gn,0),a=Vt("Graphite",2171946,.32,.15),s=Vt("Rubber",856860,.67),o=Vt("Champagne",15062207,.39,.12),l=Vt("Satin",15984601,.36,.14),c=Vt("Brass",14265709,.29,.5),h=Vt("Bronze",10056262,.41,.3),u=Vt("Recess",860993),f=Vt("BlueBack",2842812,.24),p=Vt("Porcelain",16776171,.3),x=Vt("Indigo",1319227),m=Vt("Vermilion",13513768,.26),g=Vt("Wool",16777215,.98,0,nh(1024,1024,A_)),d=R_(),_=Vt("Lens",11790079,.12,.05);_.transparent=!0,_.opacity=.19,_.depthWrite=!1;let y=new Ir;y.moveTo(-.421,-.421),y.lineTo(.421,-.421),y.lineTo(.421,.421),y.lineTo(-.421,.421),y.closePath();for(let R=0;R<4;R++){let U=new Bi,z=R*Pt/2;[[-.38,-.298],[.2459,-.298],[.2459,-.246],[-.38,-.246]].forEach(([G,J],$)=>{U[$?"lineTo":"moveTo"](G*Math.cos(z)-J*Math.sin(z),G*Math.sin(z)+J*Math.cos(z))}),U.closePath(),y.holes.push(U);let B=$t(n,"Channel",0,gn,0,z);for(let G of[-1,1])Gt(B,s,.626,.065,.002,0,-.067,-.0328,.272+G*.027),Gt(B,s,.002,.065,.052,0,-.067+G*.314,-.0328,.272);Gt(B,s,.626,.002,.052,0,-.067,-.065,.272)}let v=new Cs(y),b=v.attributes.uv;for(let R=0;R<b.count;R++)b.setXY(R,b.getX(R)/.842+.5,b.getY(R)/.842+.5);si(n,v,g,0,gn,0,-Pt/2),ul(n,s,[[.422,.047,.596],[.448,.057,.604],[.448,.057,.614]],!0),ul(n,o,[[.442,.054,.605],[.453,.059,.61],[.458,.059,.619],[.479,.063,.736],[.48,.064,.743],[.411,.016,.742]]),ul(n,s,[[.479,.064,.739],[.481,.064,.742],[.481,.064,.747],[.416,.018,.747],[.416,.018,.739],[.479,.064,.739]]),ul(n,a,[[.48,.064,.745],[.482,.065,.75],[.482,.065,.759],[.48,.064,.764],[.475,.06,.767],[.422,.02,.767],[.417,.017,.764],[.415,.016,.76],[.415,.016,.746],[.48,.064,.745]]);let S=[],E=[],w=[],M=[],T=0,A=[1,2,3,4,5,6,10,11,13,19,21,28,32,9,12,15,17,18,22,24,25,26,29,30,31,33,34,35,36,37,38,39,40,41,42,7,8,14,16,20,23,27];function C(R,U,z,B,G,J=1,$=0){let te=$t(R,"Tile",U,z,B,$);te.rotation.order="YXZ",te.rotation.x=G==="down"?Pt/2:G==="up"?-Pt/2:0,Gt(te,p,.033,.045,.016,.0024,0,0,.003),Gt(te,f,.03296,.04496,.0076,.0017,0,0,-.0072),G!=="down"&&si(te,I_(J),d,0,0,.01104),T++}for(let R=0;R<4;R++){let U=R*Pt/2,z=$t(t,"Leg",0,0,0,U),B=$t(n,"Side",0,0,0,U),G=(Z,re,Y,q,le,se,he,_e,Ze)=>Gt(z,Z,re,.589,Y,q,le,se,he,_e,0,Ze);G(o,.083,.083,.012,.347,.317,.347,.08,-.08),G(h,.045,.004,.0014,.348,.317,.389,.08,-.08),G(h,.004,.045,.0014,.389,.317,.348,.08,-.08),Gt(z,a,.085,.026,.085,.006,.324,.013,.324),Gt(z,c,.084,.005,.084,.002,.324,.027,.324),Gt(z,s,.095,.011,.095,.003,.371,.593,.371);for(let Z of[-1,1])Gt(B,h,.00125,.13,.001,3e-4,Z*.258,.675,.469,.177),Gt(B,c,.018,7e-4,.007,3e-4,Z*.174,gn+36e-5,.19);let J=$t(e,"Slot"+R,0,gn,0,U);Gt(J,u,.625,.003,.0517,2e-4,-.067,-.0014,.272),Gt(J,Vt("Tray",2906504,.89),.623,6e-4,.049,2e-4,-.067,38e-5,.272),w.push(J),Mi(J);let $=$t(e,"Wall"+R,0,gn,0,U),te=$t(e,"Hand"+R,0,gn,0,U);for(let Z=0;Z<11;Z++)for(let re=0;re<2;re++)C($,(Z-5)*.034-.064,.012+.0222*re,.272,"down");for(let Z=0;Z<13;Z++)C(te,(Z-6)*.034,.0225,.37,"standing",A[(R*13+Z)%A.length]);C(te,.029,.011,.126,"up",[8,16,13,25][R],R*.09-.13),Mi($),Mi(te),S.push($),E.push(te);let K=$t(r,"Switch",0,0,0,U+Pt/4);Gt(K,m,.021,.004,.014,.0019,0,.004,.055);for(let Z=-1;Z<=1;Z++)Gt(K,l,.009,4e-4,8e-4,18e-5,0,.0061,.055+Z*.002)}Mi(t),Mi(n),qs(r,s,.079,.004,6e-4),qs(r,c,.077,.002,.002);let I=Vt("Compass",16777215,.42,0,nh(512,512,C_));si(r,new Cr(.076,96),I,0,.0031,0,-Pt/2),qs(r,s,.0375,.004,.003),kf(r,c,.037,.002,.006),qs(r,u,.035,.001,.005),kf(r,l,.033,9e-4,.026),qs(r,_,.034,.023,.016),Mi(r);for(let R=0;R<2;R++){let U=P_(e,"Die"+R,R?.014:-.014,R?-.004:.004,x,m,p);U.position.y+=gn+.001,U.rotation.set(R?Pt/2:0,R?.32:-.19,0,"YXZ"),M.push(U)}if(i)for(let R of[...S,...E])e.remove(R);if(T!==144)throw Error("tile count");function L(){return S.map((R,U)=>{let z=$t(e,"FullWall"+U,0,gn,0,R.rotation.y);for(let B=0;B<18;B++)for(let G=0;G<2;G++)C(z,(B-8.5)*.034-.067,.012+.0222*G,.272,"down");return Mi(z),z})}return{root:e,body:n,base:t,panel:r,walls:S,hands:E,dice:M,slots:w,blue:f,porcelain:p,fullWalls:L,face:d}}function Gf(i){let e=new ps,t=new Ot(44,1,.018,10),n=new il({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(devicePixelRatio,2));let r=Vf(!0);r.root.position.y=-gn,r.base.visible=!1,e.add(r.root),e.add(new Ds(16775935,11719935,1.82));let a=new Ns(16774367,2.08);a.position.set(-.4,1,.32),e.add(a);let s=(E,w,M=144)=>{let T=new ms(E,w,M);return T.frustumCulled=!1,e.add(T),T},o=s(new $i(.033,.045,.016,1,.0024),r.porcelain),l=s(new $i(.03296,.04496,.0076,1,.0017),r.blue),c=new dn(.029,.0405),h=new xi(new Float32Array(288),2);c.setAttribute("shift",h),r.face.onBeforeCompile=E=>{E.vertexShader=`attribute vec2 shift;
`+E.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(vMapUv+shift)/vec2(8.,6.);`)};let u=s(c,r.face),f=document.createElement("canvas");f.width=f.height=64;let p=f.getContext("2d");p.filter="blur(5px)",p.fillRect(9,9,46,46);let x=s(new dn(1,1),new Fi({map:new Oi(f),transparent:!0,opacity:.38,depthWrite:!1})),m=new wt,g=new it,d=new it,_=new gs(new ys(new fn(1,1,1)),new Ar({color:16768887})),y=[_,_.clone(),_.clone(),_.clone()];e.add(...y);let v=0;function b(E,w,M,T){r.blue.color.set(T?1276260:2644404);for(let A of E.tiles){let C=A.n,I=E.visual(A,w);m.position.set(I.x,I.y-M,I.z),m.rotation.set(I.face*Math.PI/2,I.turn*Math.PI/2,0,"YXZ"),m.scale.setScalar(1),m.updateMatrix();for(let[R,U]of[[o,.003],[l,-.0072],[u,.01105]])R.setMatrixAt(C,g.multiplyMatrices(m.matrix,d.makeTranslation(0,0,U)));h.setXY(C,(A.id-1)%8,5-Math.floor((A.id-1)/8));let L=A.y-A.h;m.position.set(A.x+.002+L*.13,.001,A.z+.001-L*.09),m.rotation.set(-Math.PI/2,0,0),m.scale.set(A.w*2.9+L*.15,A.l*2.9+L*.15,1),m.updateMatrix(),x.setMatrixAt(C,m.matrix)}for(let A of[o,l,u,x])A.instanceMatrix.needsUpdate=!0;h.needsUpdate=!0;for(let A of r.slots)A.position.y=gn-M;y.forEach((A,C)=>{let I=E.selected[C];A.visible=!!I&&I.owner===null&&M===0,I&&(A.position.set(I.x,I.y,I.z),A.scale.set(2*I.w+.001,2*I.h+.001,2*I.l+.001))}),v>0&&(v=Math.max(0,v-w),r.dice.forEach((A,C)=>{A.rotation.set(v*v*23+A.userData.x,C*.7,v*v*18+A.userData.z,"YXZ")})),n.render(e,t)}function S(){v=.84,r.dice.forEach(E=>{let[w,M]=[[0,0],[1,0],[2,0],[3,0],[0,1],[0,-1]][Math.floor(Math.random()*6)];E.userData.x=w*Math.PI/2,E.userData.z=M*Math.PI/2})}return{camera:t,renderer:n,draw:b,roll:S,hand:Of(e,t)}}var Zs=Object.freeze({half:Object.freeze({key:"half",label:"\u534A\u81EA\u6478",goldIndicators:1,whiteAsGold:1,canPong:!0,canOpenKong:!0,canConcealedKong:!0,canAddedKong:!0,canRobKong:!0,threeGold:!0,goldDrawRange:null}),full:Object.freeze({key:"full",label:"\u5168\u81EA\u6478",goldIndicators:2,whiteAsGold:2,canPong:!1,canOpenKong:!1,canConcealedKong:!0,canAddedKong:!1,canRobKong:!1,threeGold:!1,goldDrawRange:[4,6]})}),L_=Object.freeze(["",...Array.from({length:9},(i,e)=>e+1+"\u4E07"),...Array.from({length:9},(i,e)=>e+1+"\u7B52"),...Array.from({length:9},(i,e)=>e+1+"\u6761"),"\u4E1C\u98CE","\u5357\u98CE","\u897F\u98CE","\u5317\u98CE","\u7EA2\u4E2D","\u53D1\u8D22","\u767D\u677F","\u6885","\u5170","\u7AF9","\u83CA","\u6625","\u590F","\u79CB","\u51AC"]),D_=Object.freeze([1,9,10,18,19,27,28,29,30,31,32,33,34]);function Js(i="half"){if(i==="full"||i==="full-auto"||i==="\u5168\u81EA\u6478")return"full";if(i==="half"||i==="half-auto"||i==="\u534A\u81EA\u6478")return"half";throw new RangeError("\u672A\u77E5\u9F99\u5CA9\u9EBB\u5C06\u6A21\u5F0F\uFF1A"+i)}var Ys=i=>Number.isInteger(i)&&i>=35&&i<=42,U_=i=>Number.isInteger(i)&&i>=1&&i<=27,kr=i=>L_[i]||"\u672A\u77E5\u724C";function N_(){let i=[];for(let e=1;e<=34;e++)for(let t=0;t<4;t++)i.push(e);for(let e=35;e<=42;e++)i.push(e);return i}function F_(i,e=Math.random){let t=i.slice();for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return t}function ih(i){return i instanceof Set?i:new Set(i||[])}function oi(i,e=[]){return i===34||ih(e).has(i)}function O_(i,e=[],t="half"){let n=Zs[Js(t)],r=ih(e);return i.reduce((a,s)=>s===34?a+n.whiteAsGold:a+(r.has(s)?1:0),0)}function rh(i,e){let t=ih(e),n=Array(34).fill(0),r=0;for(let a of i){if(!Number.isInteger(a)||a<1||a>34)return null;a===34||t.has(a)?r++:n[a-1]++}return{counts:n,jokers:r}}function Ks(i,e){let t=new Map;function n(r,a){if(a<0)return!1;let s=r.findIndex(c=>c>0);if(s<0)return a%3===0;let o=r.join(",")+"|"+a;if(t.has(o))return t.get(o);let l=Math.min(3,r[s]);for(let c=1;c<=l;c++){let h=3-c;if(h>a)continue;r[s]-=c;let u=n(r,a-h);if(r[s]+=c,u)return t.set(o,!0),!0}if(s<27){let c=Math.floor(s/9)*9,h=c+8,u=Math.max(c,s-2);for(let f=u;f<=s&&f+2<=h;f++){let p=[],x=0;for(let m=f;m<=f+2;m++)r[m]>0?(r[m]--,p.push(m)):x++;if(x<=a&&n(r,a-x)){for(let m of p)r[m]++;return t.set(o,!0),!0}for(let m of p)r[m]++}}return t.set(o,!1),!1}return n(i.slice(),e)}function B_(i,e){for(let t=0;t<i.length;t++){if(i[t]>=2){i[t]-=2;let n=Ks(i,e);if(i[t]+=2,n)return!0}if(i[t]>=1&&e>=1){i[t]--;let n=Ks(i,e-1);if(i[t]++,n)return!0}}return e>=2&&Ks(i,e-2)}function z_(i,e){let t=0,n=0;for(let a of i)t+=Math.floor(a/2),n+=a%2;if(n>e)return!1;let r=e-n;return r%2===0&&t+n+r/2===7}function k_(i,e){let t=new Set(D_),n=0,r=0;for(let a=1;a<=34;a++){let s=i[a-1];if(!t.has(a)&&s>0)return!1;t.has(a)&&(s===0?n++:r+=s-1)}return r>1?!1:e===n+(r===0?1:0)}function V_(i){if(!i||i.jokers!==1)return!1;let e=0,t=0;for(let n of i.counts)e+=Math.floor(n/2),t+=n%2;return e===6&&t===0}function Hf(i,e,t=0){if(i.length!==13-3*t)return!1;let n=rh(i,e);return!n||n.jokers!==1?!1:Ks(n.counts,0)?!0:t===0&&V_(n)}function G_(i,e,t,n=0){if(e==null)return!1;let r=i.slice(),a=r.indexOf(e);if(a<0||(r.splice(a,1),r.length!==13-3*n))return!1;let s=rh(r,t);return!s||s.jokers!==1?!1:Ks(s.counts,0)}function ji(i,e={}){let t=Js(e.mode||"half"),n=Math.max(0,Math.min(4,Number.isInteger(e.meldCount)?e.meldCount:0)),r=e.goldFaces||[],a=O_(i,r,t),s=Zs[t];if(s.threeGold&&a>=3)return{win:!0,kind:"three-gold",goldCount:a,tourLevel:0};if(s.goldDrawRange&&a>=s.goldDrawRange[0]&&a<=s.goldDrawRange[1])return{win:!0,kind:"gold-draw",goldCount:a,tourLevel:0};let o=14-3*n;if(i.length!==o)return{win:!1,reason:"\u548C\u724C\u624B\u724C\u5F20\u6570\u4E0E\u526F\u9732\u6570\u91CF\u4E0D\u7B26",goldCount:a,expectedLength:o};let l=rh(i,r);if(!l)return{win:!1,reason:"\u624B\u724C\u5305\u542B\u82B1\u724C\u6216\u65E0\u6548\u724C",goldCount:a};let c="";if(n===0&&k_(l.counts,l.jokers)?c="thirteen-orphans":n===0&&z_(l.counts,l.jokers)?c="seven-pairs":B_(l.counts,l.jokers)&&(c="standard"),!c)return{win:!1,reason:"\u672A\u6EE1\u8DB3\u9F99\u5CA9\u9EBB\u5C06\u548C\u724C\u724C\u578B",goldCount:a};let h=Number.isInteger(e.tourLevel)?Math.max(0,Math.min(3,e.tourLevel)):0;c==="thirteen-orphans"?h=2:c==="standard"&&e.winMethod==="self-draw"&&G_(i,e.winningTile,r,n)&&(h=Math.max(1,h));let u={win:!0,kind:c,pattern:c,goldCount:a,tourLevel:h};return e.winMethod==="gold-claim"?{...u,kind:"rob-gold"}:e.winMethod==="rob-kong"?{...u,kind:"rob-kong"}:e.winMethod==="initial"?{...u,kind:"heavenly"}:h===1&&c==="standard"?{...u,kind:"single-tour"}:u}function H_(i,e={}){if(!i||!i.win)return 0;let t=i.kind==="heavenly"?i.pattern||"standard":i.kind,n=Math.max(0,Math.min(3,i.tourLevel||0));return t==="rob-gold"?4:t==="three-gold"?3:t==="gold-draw"?(e.goldDrawMultipliers||{})[i.goldCount]??null:t==="rob-kong"?e.robKongMultiplier??e.selfDrawMultiplier??2:t==="thirteen-orphans"?10:t==="seven-pairs"?[3,6,12,24][n]:t==="single-tour"||t==="standard"?[2,5,10,20][n]:e.selfDrawMultiplier??2}function W_({winner:i,dealer:e,win:t,playerCount:n=4,base:r=1,dealerMultiplier:a=2,scoring:s={}}){if(!Number.isInteger(i)||i<0||i>=n)throw new RangeError("winner \u5EA7\u4F4D\u65E0\u6548");if(!Number.isInteger(e)||e<0||e>=n)throw new RangeError("dealer \u5EA7\u4F4D\u65E0\u6548");let o=H_(t,s);if(!Number.isFinite(o))throw new Error("\u8BE5\u548C\u724C\u7C7B\u578B\u5C1A\u672A\u914D\u7F6E\u756A\u6570\uFF0C\u4E0D\u80FD\u81EA\u52A8\u7ED3\u7B97");let l=Array(n).fill(0);for(let c=0;c<n;c++){if(c===i)continue;let h=i===e||c===e?a:1,u=r*o*h;l[c]-=u,l[i]+=u}return{multiplier:o,deltas:l,winnerGain:l[i]}}function X_(i,e=0){return e!==0&&e!==1?0:(U_(i)?2:1)*(e===1?2:1)}function ai(i,e,t){for(let n=0;n<t;n++){let r=i.indexOf(e);if(r<0)return!1;i.splice(r,1)}return!0}var fl=class{constructor(e={}){this.mode=Js(e.mode||"half"),this.rng=e.rng||Math.random,this.allowDiscardWild=!!e.allowDiscardWild,this.baseScore=e.baseScore??1,this.dealerMultiplier=e.dealerMultiplier??2,this.scoring=e.scoring||{},this.reset()}reset(){this.players=Array.from({length:4},(e,t)=>({seat:t,hand:[],flowers:[],melds:[],discards:[],score:0,tourLevel:0})),this.wall=[],this.goldIndicators=[],this.goldFaces=[],this.dealer=0,this.turn=0,this.phase="idle",this.lastDraw=null,this.lastDiscard=null,this.pendingKong=null,this.openingClaims=[],this.followEvents=[],this.events=[],this.winner=null,this.winResult=null,this.winSettlement=null}start({dealer:e=0}={}){if(!Number.isInteger(e)||e<0||e>3)throw new RangeError("\u5E84\u5BB6\u5EA7\u4F4D\u5FC5\u987B\u4E3A0\u20133");this.reset(),this.dealer=e,this.turn=e,this.wall=F_(N_(),this.rng);for(let t=0;t<13;t++)for(let n=0;n<4;n++)this.players[(e+n)%4].hand.push(this.wall.shift());this.players[e].hand.push(this.wall.shift());for(let t=0;t<4;t++)this.replaceInitialFlowers(this.players[t]);return this.revealGoldIndicators(),this.openingClaims=this.findOpeningClaims(),this.phase=this.openingClaims.length?"opening-claim":"discard",this.events.push({type:"start",dealer:e,mode:this.mode,goldFaces:this.goldFaces.slice()}),this.snapshot()}replaceInitialFlowers(e){let t=e.hand.filter(Ys);for(e.hand=e.hand.filter(n=>!Ys(n));t.length;){let n=t.shift();e.flowers.push(n);let r=this.wall.pop();if(r==null)break;Ys(r)?t.push(r):e.hand.push(r)}e.flowerKongs=Math.floor(e.flowers.length/4)}revealGoldIndicators(){let e=Zs[this.mode].goldIndicators,t=0;for(;this.goldIndicators.length<e&&this.wall.length&&t++<144;){let n=this.wall.pop();if(Ys(n)){this.players[this.dealer].flowers.push(n),this.players[this.dealer].flowerKongs=Math.floor(this.players[this.dealer].flowers.length/4);continue}if(this.mode==="full"&&this.goldIndicators.includes(n)){this.wall.unshift(n);continue}this.goldIndicators.push(n)}this.goldFaces=this.goldIndicators.slice()}findOpeningClaims(){let e=this.players[this.dealer],t=ji(e.hand,{mode:this.mode,goldFaces:this.goldFaces,winMethod:"initial"});if(t.win)return[{player:this.dealer,kind:"heavenly",win:t}];if(this.mode!=="half"||!this.goldIndicators.length)return[];let n=this.goldIndicators[0],r=[];for(let a=1;a<4;a++){let s=(this.dealer+a)%4,o=this.players[s].hand;if(o.length!==13)continue;let l=ji([...o,n],{mode:this.mode,goldFaces:this.goldFaces,winningTile:n,winMethod:"gold-claim"});l.win&&r.push({player:s,kind:"rob-gold",win:l})}if(r.length)return r;for(let a of e.hand){if(!this.allowDiscardWild&&oi(a,this.goldFaces))continue;let s=e.hand.slice();if(!ai(s,a,1))continue;s.push(n);let o=ji(s,{mode:this.mode,goldFaces:this.goldFaces,winningTile:n,winMethod:"gold-claim"});if(o.win)return[{player:this.dealer,kind:"rob-gold",win:o,discardTile:a}]}return[]}resolveOpeningClaim(e=this.openingClaims[0]?.player){let t=this.openingClaims.find(r=>r.player===e);if(this.phase!=="opening-claim"||!t)return!1;let n=this.players[e];if(t.kind==="rob-gold"){if(t.discardTile!=null&&!ai(n.hand,t.discardTile,1))return!1;let r=this.goldIndicators.shift();if(r==null)return!1;n.hand.push(r)}return this.winner=e,this.winResult=t.kind==="heavenly"?{...t.win,kind:"heavenly",pattern:t.win.pattern||t.win.kind}:t.win,this.phase="finished",this.events.push({type:"opening-win",player:e,kind:t.kind}),this.winResult}nextSeat(e){return(e+1)%4}isWild(e){return oi(e,this.goldFaces)}canChow(){return!1}canRon(){return!1}availableClaims(){if(this.mode!=="half"||this.phase!=="claim"||!this.lastDiscard||this.isWild(this.lastDiscard.tile))return[];let{player:e,tile:t}=this.lastDiscard,n=[];for(let r=0;r<4;r++){if(r===e)continue;let a=this.players[r].hand.filter(s=>s===t).length;a>=2&&!this.isWild(t)&&n.push({player:r,pong:!0,kong:a>=3})}return n}draw(e=this.turn){return this.phase!=="draw"||e!==this.turn?!1:this.drawWithReplacement(e,"head")}drawWithReplacement(e,t="tail"){let n=this.players[e],r=t==="head"?this.wall.shift():this.wall.pop();if(r==null)return this.phase="finished",this.events.push({type:"wall-exhausted"}),!1;for(;Ys(r);)if(n.flowers.push(r),n.flowerKongs=Math.floor(n.flowers.length/4),this.events.push({type:"flower",player:e,tile:r,count:n.flowers.length}),r=this.wall.pop(),r==null)return this.phase="finished",this.events.push({type:"wall-exhausted"}),!1;return n.hand.push(r),this.lastDraw={player:e,tile:r,source:t},this.phase="discard",this.events.push({type:"draw",player:e,tile:r,source:t}),r}canDiscardWildForTour(e,t){let n=this.players[e];if(!n||!this.isWild(t)||!n.hand.includes(t))return!1;let r=n.hand.slice();return ai(r,t,1)?Hf(r,this.goldFaces,n.melds.length):!1}discard(e,t){if(this.phase!=="discard"||e!==this.turn)return!1;let n=this.players[e],r=n.hand;if(!r.includes(t))return!1;let a=r.slice();if(!ai(a,t,1))return!1;let s=this.isWild(t)&&Hf(a,this.goldFaces,n.melds.length),o=r.every(h=>this.isWild(h));if(!this.allowDiscardWild&&this.isWild(t)&&!s&&!o)return!1;let l=s?Math.min(3,(n.tourLevel||0)+1):0,c=n.discards.length;return ai(r,t,1)?(n.tourLevel=l,this.players[e].discards.push(t),this.lastDiscard={player:e,tile:t,round:c},this.lastDraw=null,this.recordFollow(e,t,c),this.events.push({type:"discard",player:e,tile:t,round:c}),this.mode==="full"?(this.turn=this.nextSeat(e),this.phase="draw"):this.phase="claim",!0):!1}recordFollow(e,t,n){if(n>1||!this.players[this.dealer].discards[n]&&this.dealer===e||!this.players.every(l=>l.discards.length>n))return;let r=this.players[this.dealer].discards[n];if(r==null)return;let a=this.players.filter(l=>l.seat!==this.dealer&&l.discards[n]===r);if(a.length!==3)return;let s=X_(r,n);this.players[this.dealer].score-=s*3;for(let l of a)l.score+=s;let o={round:n,tile:r,pointsPerFollower:s,dealer:this.dealer,followers:a.map(l=>l.seat)};this.followEvents.push(o),this.events.push({type:"follow-payment",...o})}passClaims(){return this.phase!=="claim"||!this.lastDiscard?!1:(this.turn=this.nextSeat(this.lastDiscard.player),this.lastDiscard=null,this.phase="draw",!0)}pong(e){if(this.phase!=="claim"||!this.lastDiscard||!this.availableClaims().some(a=>a.player===e&&a.pong))return!1;let{tile:t,player:n}=this.lastDiscard;if(!ai(this.players[e].hand,t,2))return!1;let r=this.players[n].discards;return r[r.length-1]===t&&r.pop(),this.players[e].melds.push({type:"pong",tile:t,from:n,concealed:!1}),this.players[e].tourLevel=0,this.lastDiscard=null,this.lastDraw=null,this.turn=e,this.phase="discard",this.events.push({type:"pong",player:e,tile:t,from:n}),!0}kongFromDiscard(e){if(this.mode!=="half"||this.phase!=="claim"||!this.lastDiscard||!this.availableClaims().some(a=>a.player===e&&a.kong))return!1;let{tile:t,player:n}=this.lastDiscard;if(!ai(this.players[e].hand,t,3))return!1;let r=this.players[n].discards;return r[r.length-1]===t&&r.pop(),this.players[e].melds.push({type:"kong",tile:t,from:n,concealed:!1,added:!1}),this.players[e].tourLevel=0,this.lastDiscard=null,this.turn=e,this.phase="draw",this.events.push({type:"open-kong",player:e,tile:t,from:n}),this.drawWithReplacement(e,"tail"),!0}concealedKong(e,t){return!Zs[this.mode].canConcealedKong||this.phase!=="discard"||e!==this.turn||this.players[e].hand.filter(n=>n===t).length<4||!ai(this.players[e].hand,t,4)?!1:(this.players[e].melds.push({type:"kong",tile:t,from:e,concealed:!0,added:!1}),this.players[e].tourLevel=0,this.phase="draw",this.events.push({type:"concealed-kong",player:e,tile:t}),this.drawWithReplacement(e,"tail"),!0)}addedKong(e,t){if(!Zs[this.mode].canAddedKong||this.phase!=="discard"||e!==this.turn)return!1;let n=this.players[e].melds.findIndex(r=>r.type==="pong"&&r.tile===t);return n<0||!ai(this.players[e].hand,t,1)?!1:(this.pendingKong={player:e,tile:t,meldIndex:n},this.phase="rob-kong",this.events.push({type:"added-kong-pending",player:e,tile:t}),this.availableRobKong().length?!0:this.completeAddedKong())}availableRobKong(){if(this.mode!=="half"||this.phase!=="rob-kong"||!this.pendingKong)return[];let{player:e,tile:t}=this.pendingKong,n=[];for(let r=0;r<4;r++){if(r===e)continue;let a=ji([...this.players[r].hand,t],{mode:this.mode,goldFaces:this.goldFaces,meldCount:this.players[r].melds.length,winningTile:t,winMethod:"rob-kong"});a.win&&n.push({player:r,win:a})}return n}robKong(e){if(!this.availableRobKong().some(a=>a.player===e))return!1;let{tile:t,player:n}=this.pendingKong,r=this.availableRobKong().find(a=>a.player===e).win;return this.players[e].hand.push(t),this.winner=e,this.winResult=r,this.phase="finished",this.events.push({type:"rob-kong",player:e,declarer:n,tile:t}),this.pendingKong=null,!0}completeAddedKong(){if(!this.pendingKong)return!1;let{player:e,tile:t,meldIndex:n}=this.pendingKong,r=this.players[e].melds[n];return!r||r.type!=="pong"?!1:(r.type="kong",this.players[e].tourLevel=0,r.added=!0,r.concealed=!1,this.pendingKong=null,this.turn=e,this.phase="draw",this.events.push({type:"added-kong",player:e,tile:t}),this.drawWithReplacement(e,"tail"),!0)}declareSelfDraw(e=this.turn,t=0){if(this.phase!=="discard"||e!==this.turn)return!1;let n=ji(this.players[e].hand,{mode:this.mode,goldFaces:this.goldFaces,meldCount:this.players[e].melds.length,winningTile:this.lastDraw?.player===e?this.lastDraw.tile:null,winMethod:"self-draw",tourLevel:Math.max(t,this.players[e].tourLevel||0)});return n.win?(this.winner=e,this.winResult=n,this.phase="finished",this.events.push({type:"self-draw-win",player:e,win:n}),n):!1}settleCurrentWin(){if(this.winSettlement)return this.winSettlement;if(this.phase!=="finished"||this.winner==null||!this.winResult)return!1;let e=W_({winner:this.winner,dealer:this.dealer,win:this.winResult,playerCount:4,base:this.baseScore,dealerMultiplier:this.dealerMultiplier,scoring:this.scoring});return e.deltas.forEach((t,n)=>{this.players[n].score+=t}),this.winSettlement=e,e}advanceDealer({winner:e=this.winner,draw:t=!1}={}){return t||e===this.dealer?this.dealer:this.nextSeat(this.dealer)}snapshot(){return{mode:this.mode,phase:this.phase,dealer:this.dealer,turn:this.turn,wallCount:this.wall.length,goldIndicators:this.goldIndicators.slice(),goldFaces:this.goldFaces.slice(),players:this.players.map(e=>({seat:e.seat,hand:e.hand.slice(),flowers:e.flowers.slice(),flowerKongs:e.flowerKongs||0,melds:e.melds.map(t=>({...t})),discards:e.discards.slice(),score:e.score,tourLevel:e.tourLevel||0})),lastDraw:this.lastDraw&&{...this.lastDraw},lastDiscard:this.lastDiscard&&{...this.lastDiscard},openingClaims:this.openingClaims.map(e=>({...e})),winner:this.winner,winResult:this.winResult&&{...this.winResult},winSettlement:this.winSettlement&&{...this.winSettlement},followEvents:this.followEvents.map(e=>({...e})),events:this.events.slice()}}};var Wf=(i,e)=>(e-i+4)%4;function Xf(i){let e=new Map;for(let t of i)e.set(t,(e.get(t)||0)+1);return e}function q_(i){let e=new Map;function t(n){let r=n.findIndex(l=>l>0);if(r<0)return 0;let a=n.join(",");if(e.has(a))return e.get(a);let s=-1/0,o=(l,c)=>{for(let u of l)n[u]--;let h=c+t(n);for(let u of l)n[u]++;s=Math.max(s,h)};return n[r]>=3&&o([r,r,r],6.8),n[r]>=2&&o([r,r],2.65),r<7&&n[r+1]&&n[r+2]&&o([r,r+1,r+2],5.8),r<8&&n[r+1]&&o([r,r+1],1.25),r<7&&n[r+2]&&o([r,r+2],.72),o([r],-.48),e.set(a,s),s}return t(i.slice())}function Y_(i,e=[]){let t=new Set([...e,34]),n=Array(34).fill(0),r=0;for(let s of i)t.has(s)?r++:s>=1&&s<=34&&n[s-1]++;let a=r*5.4;for(let s=0;s<3;s++)a+=q_(n.slice(s*9,s*9+9));for(let s=27;s<34;s++){let o=n[s];a+=o>=3?6.8:o===2?2.65:o===1?-1.1:0}return a}function Z_(i,e=[],t=Math.random){if(!i.length)return null;let n=[...new Set(i)].filter(o=>!oi(o,e)),r=n.length?n:[...new Set(i)],a=-1/0,s=[];for(let o of r){let l=i.slice();l.splice(l.indexOf(o),1);let c=Y_(l,e);c>a+1e-7?(a=c,s=[o]):Math.abs(c-a)<=1e-7&&s.push(o)}return s[Math.floor(t()*s.length)]}var dl=class{constructor(e={}){this.mode=Js(e.mode||"half"),this.rng=e.rng||Math.random,this.humanSeat=e.humanSeat??0,this.baseScore=e.baseScore??1,this.dealerMultiplier=e.dealerMultiplier??2,this.scoring={goldDrawMultipliers:{4:4,5:8,6:16},robKongMultiplier:2,...e.scoring||{}},this.totalScores=[0,0,0,0],this.round=0,this.pendingPrompt=null,this.passed=new Set,this.message="",this.game=null}start({dealer:e}={}){let t=e??Math.floor(this.rng()*4);return this.game=new fl({mode:this.mode,rng:this.rng,baseScore:this.baseScore,dealerMultiplier:this.dealerMultiplier,scoring:this.scoring}),this.game.start({dealer:t}),this.game.players.forEach((n,r)=>{n.score=this.totalScores[r]}),this.round++,this.pendingPrompt=null,this.passed.clear(),this.message="\u65B0\u7684\u4E00\u5C40\u5F00\u59CB",this.snapshot()}get phase(){return this.game?.phase||"idle"}get dealer(){return this.game?.dealer??0}get turn(){return this.game?.turn??0}_winFor(e,t="self-draw",n=null){let r=this.game.players[e];return ji(r.hand,{mode:this.mode,goldFaces:this.game.goldFaces,meldCount:r.melds.length,winningTile:n,winMethod:t,tourLevel:r.tourLevel||0})}_finishWin(e,t,n="self-draw-win"){this.game.winner=e,this.game.winResult=t,this.game.phase="finished",this.game.events.push({type:n,player:e,win:t}),this.pendingPrompt=null,this._settle(),this.message=this.game.winResult?.kind==="heavenly"?"\u5929\u80E1\uFF01":e===this.humanSeat?"\u81EA\u6478\u6210\u529F\uFF01":"AI "+(e+1)+" \u81EA\u6478"}_settle(){if(this.game?.phase!=="finished"||this.game.winner==null||this.game.winSettlement)return;this.game.settleCurrentWin()&&(this.totalScores=this.game.players.map(t=>t.score))}_seatOrder(e,t){return e.slice().sort((n,r)=>Wf(t,n.player)-Wf(t,r.player))}_openingStep(){let e=this._seatOrder(this.game.openingClaims.filter(n=>!this.passed.has(n.player)),this.game.dealer);if(!e.length)return this.game.phase="discard",this.game.turn=this.game.dealer,this.pendingPrompt=null,this.message="\u5F00\u5C40\u62A2\u91D1\u9636\u6BB5\u7ED3\u675F","opening-passed";let t=e[0];return t.player===this.humanSeat?(this.pendingPrompt="opening-claim",this.message=t.kind==="heavenly"?"\u5929\u80E1\uFF01":"\u53EF\u4EE5\u62A2\u91D1\uFF0C\u9009\u62E9\u80E1\u724C\u6216\u8FC7","human-input"):(this.game.resolveOpeningClaim(t.player),this._settle(),this.message=t.kind==="heavenly"?"AI \u5929\u80E1":"AI "+(t.player+1)+" \u62A2\u91D1","ai-opening-win")}_claimStep(){let e=this._seatOrder(this.game.availableClaims().filter(o=>!this.passed.has(o.player)),this.game.lastDiscard.player);if(!e.length)return this.game.passClaims(),this.passed.clear(),this.pendingPrompt=null,"claims-passed";let t=e[0];if(t.player===this.humanSeat)return this.pendingPrompt="claim",this.message=t.kong?"\u53EF\u4EE5\u78B0\u6216\u6760\uFF0C\u6216\u9009\u62E9\u8FC7":"\u53EF\u4EE5\u78B0\u724C\uFF0C\u6216\u9009\u62E9\u8FC7","human-input";let n=this.game.lastDiscard.tile,r=this.game.players[t.player].hand.filter(o=>o===n).length,a=t.kong&&r>=3,s=t.pong&&(n>=28||this.rng()<.42);return a&&this.game.kongFromDiscard(t.player)?(this.passed.clear(),this.pendingPrompt=null,this.message="AI "+(t.player+1)+" \u660E\u6760","ai-kong"):s&&this.game.pong(t.player)?(this.passed.clear(),this.pendingPrompt=null,this.message="AI "+(t.player+1)+" \u78B0\u724C","ai-pong"):(this.passed.add(t.player),"ai-pass-claim")}_robKongStep(){let e=this._seatOrder(this.game.availableRobKong().filter(n=>!this.passed.has(n.player)),this.game.pendingKong.player);if(!e.length)return this.game.completeAddedKong(),this.pendingPrompt=null,this.passed.clear(),this.message="\u8865\u6760\u5B8C\u6210","kong-complete";let t=e[0];return t.player===this.humanSeat?(this.pendingPrompt="rob-kong",this.message="\u53EF\u4EE5\u62A2\u6760\u80E1\uFF0C\u6216\u9009\u62E9\u8FC7","human-input"):(this.game.robKong(t.player),this._settle(),this.message="AI "+(t.player+1)+" \u62A2\u6760\u80E1","ai-rob-kong")}_aiTurnStep(){let e=this.game.turn,t=this.game.players[e];if(this.game.phase==="draw"){let u=this.game.draw(e);if(u===!1)return this.message="\u6D41\u5C40\uFF1A\u724C\u5899\u5DF2\u7A7A","draw-end";let f=this._winFor(e,"self-draw",u);return f.win?(this._finishWin(e,f),"ai-win"):(this.message="AI "+(e+1)+" \u6478\u724C","ai-draw")}if(this.game.phase!=="discard")return"idle";let n=this.game.lastDraw?.player===e?this.game.lastDraw.tile:null,r=this._winFor(e,"self-draw",n);if(r.win)return this._finishWin(e,r),"ai-win";let a=Xf(t.hand);for(let[u,f]of a)if(f===4&&!oi(u,this.game.goldFaces)&&this.game.concealedKong(e,u))return this.message="AI "+(e+1)+" \u6697\u6760","ai-concealed-kong";if(this.mode==="half"){for(let u of t.melds)if(u.type==="pong"&&a.has(u.tile)&&!oi(u.tile,this.game.goldFaces)&&this.rng()<.22&&this.game.addedKong(e,u.tile))return this.message="AI "+(e+1)+" \u7533\u8BF7\u8865\u6760","ai-added-kong"}let s=Z_(t.hand,this.game.goldFaces,this.rng),o=t.hand.filter(u=>this.game.canDiscardWildForTour(e,u));if(o.length&&this.rng()<(t.tourLevel?.72:.2)&&(s=o[0]),s==null)return"idle";let l=t.hand.some(u=>!oi(u,this.game.goldFaces)),c=this.game.allowDiscardWild;l||(this.game.allowDiscardWild=!0);let h=this.game.discard(e,s);return this.game.allowDiscardWild=c,h?(this.message="AI "+(e+1)+" \u6253\u51FA "+kr(s),this.passed.clear(),"ai-discard"):"idle"}stepAI(){return!this.game||this.game.phase==="finished"?"finished":this.pendingPrompt?"human-input":this.game.phase==="opening-claim"?this._openingStep():this.game.phase==="claim"?this._claimStep():this.game.phase==="rob-kong"?this._robKongStep():this.game.phase==="draw"||this.game.phase==="discard"?this.game.turn===this.humanSeat?"human-input":this._aiTurnStep():"idle"}humanDraw(){if(!this.game||this.game.phase!=="draw"||this.game.turn!==this.humanSeat)return!1;let e=this.game.draw(this.humanSeat);return e===!1?(this.message="\u6D41\u5C40\uFF1A\u724C\u5899\u5DF2\u7A7A",!1):(this.pendingPrompt=null,this.message="\u6478\u5230 "+kr(e),e)}humanDiscard(e){if(!this.game||this.game.phase!=="discard"||this.game.turn!==this.humanSeat)return!1;let t=this.game.discard(this.humanSeat,e);return t&&(this.pendingPrompt=null,this.passed.clear(),this.message="\u4F60\u6253\u51FA "+kr(e)),t}humanSelfDraw(){if(!this.game||this.game.phase!=="discard"||this.game.turn!==this.humanSeat)return!1;let e=this._winFor(this.humanSeat,"self-draw",this.game.lastDraw?.player===this.humanSeat?this.game.lastDraw.tile:null);return e.win?(this._finishWin(this.humanSeat,e),e):!1}humanOpeningWin(){if(!this.game||this.game.phase!=="opening-claim"||this.pendingPrompt!=="opening-claim")return!1;let e=this.game.resolveOpeningClaim(this.humanSeat);return e?(this._settle(),this.pendingPrompt=null,this.message=e.kind==="heavenly"?"\u5929\u80E1\uFF01":"\u62A2\u91D1\u6210\u529F\uFF01",e):!1}humanPong(){if(!this.game||this.pendingPrompt!=="claim")return!1;let e=this.game.pong(this.humanSeat);return e&&(this.pendingPrompt=null,this.passed.clear(),this.message="\u4F60\u78B0\u724C"),e}humanKongFromDiscard(){if(!this.game||this.pendingPrompt!=="claim")return!1;let e=this.game.kongFromDiscard(this.humanSeat);return e&&(this.pendingPrompt=null,this.passed.clear(),this.message="\u4F60\u660E\u6760"),e}humanRobKong(){if(!this.game||this.pendingPrompt!=="rob-kong")return!1;let e=this.game.robKong(this.humanSeat);return e&&(this._settle(),this.pendingPrompt=null,this.message="\u62A2\u6760\u80E1\u6210\u529F\uFF01"),e}humanConcealedKong(e){if(!this.game||this.game.phase!=="discard"||this.game.turn!==this.humanSeat)return!1;let t=this.game.concealedKong(this.humanSeat,e);return t&&(this.message="\u4F60\u6697\u6760",this.pendingPrompt=null),t}humanAddedKong(e){if(!this.game||this.mode!=="half"||this.game.phase!=="discard"||this.game.turn!==this.humanSeat)return!1;let t=this.game.addedKong(this.humanSeat,e);return t&&(this.message="\u4F60\u7533\u8BF7\u8865\u6760",this.pendingPrompt=null),t}humanPass(){return!this.game||!this.pendingPrompt?!1:(this.passed.add(this.humanSeat),this.pendingPrompt=null,this.message="\u5DF2\u8FC7",!0)}humanKongOptions(){if(!this.game||this.game.phase!=="discard"||this.game.turn!==this.humanSeat)return[];let e=this.game.players[this.humanSeat],t=Xf(e.hand),n=[];for(let[r,a]of t)a===4&&!oi(r,this.game.goldFaces)&&n.push({type:"concealed",tile:r}),this.mode==="half"&&a>=1&&e.melds.some(s=>s.type==="pong"&&s.tile===r)&&!oi(r,this.game.goldFaces)&&n.push({type:"added",tile:r});return n}humanClaimOptions(){return!this.game||this.game.phase!=="claim"?null:this.game.availableClaims().find(e=>e.player===this.humanSeat)||null}humanRobKongOption(){return!this.game||this.game.phase!=="rob-kong"?null:this.game.availableRobKong().find(e=>e.player===this.humanSeat)||null}humanWinOption(){if(!this.game||this.game.phase!=="discard"||this.game.turn!==this.humanSeat)return null;let e=this.game.lastDraw?.player===this.humanSeat?this.game.lastDraw.tile:null,t=this._winFor(this.humanSeat,"self-draw",e);return t.win?t:null}nextRound(){if(!this.game||this.game.phase!=="finished")return!1;this.totalScores=this.game.players.map(t=>t.score);let e=this.game.advanceDealer({winner:this.game.winner,draw:this.game.winner==null});return this.start({dealer:e}),!0}snapshot(){return this.game?(this.totalScores=this.game.players.map(e=>e.score),{...this.game.snapshot(),round:this.round,humanSeat:this.humanSeat,totalScores:this.totalScores.slice(),pendingPrompt:this.pendingPrompt,message:this.message,humanClaim:this.humanClaimOptions(),humanRobKong:this.humanRobKongOption(),humanWin:this.humanWinOption(),humanKongs:this.humanKongOptions()}):{phase:"idle",mode:this.mode,totalScores:this.totalScores.slice()}}};var fe=i=>document.getElementById(i),xt=fe("cam"),er=fe("view"),At=fe("ui").getContext("2d"),Ti=fe("start"),Ge=new hl,Wr=Q.createSound(),K_=new $f.AR.Detector,_n=document.createElement("canvas"),qf=_n.getContext("2d",{willReadFrequently:!0}),$s=new Map;Ge.sit();var An,pl=!0,ml=!0,Be=null,ln=!1,kn=null,vl=new Map,hh="half",vn=null,xl=-1,Si=!1,Ut,ct="practice",wi,sh,Qi="",Vn=[],rt=!1,Yf=0,gl=-1,oh=-1,Vr=0,gt=0,Cn,xn,Lt,lh=!1,tr=-2,yl=0,jf="",ah=!1,Zf=!1,Gr=0;function Qf(i,e=2){jf=i,yl=performance.now()/1e3+e}function li(){for(let i of Ge.grips.keys())Ge.release(i,!1);Ge.tracks=[],$s.clear(),Ut?.hand.reset()}function ed(i){let e=Ut.camera;e.userData.f=i,e.fov=2*Math.atan(xn/(2*i))*180/Math.PI,e.aspect=Cn/xn,e.updateProjectionMatrix()}function Hr(){Cn=innerWidth,xn=innerHeight,Ut.renderer.setSize(Cn,xn,!1);let i=Math.min(devicePixelRatio,2);if(fe("ui").width=Cn*i,fe("ui").height=xn*i,At.setTransform(i,0,0,i,0,0),li(),Vn=[],Vr=0,rt=!1,An=new sl(Cn,xn),vn=null,xl=-1,gl=-1,Si=!1,oh=-1,Gr=0,ml=!0,document.body.classList.remove("minimal"),fe("perspective").hidden=ct!=="practice",fe("tip").textContent="",yl=0,ct==="practice")uh(),rt=!0;else if(xt.videoWidth){Lt=Q.cameraView(xt,Cn,xn,!1),ed(Ji(Lt.width,Lt.height));let e=(ct==="marker"?720:640)/Math.max(xt.videoWidth,xt.videoHeight);_n.width=Math.round(xt.videoWidth*e),_n.height=Math.round(xt.videoHeight*e)}ln&&Be&&yn()}function uh(){let i=An.camera(ct==="practice"?0:Ji(Lt.width,Lt.height));ed(i.f),J_(i,1),fe("perspective").textContent=An.zoom>1?"\u8FD1\u770B":"\u5EA7\u4F4D"}function J_(i,e){Ut.camera.position.lerp(i.p,e),Ut.camera.quaternion.slerp(i.q,e)}function bl(i,e){let t=Ut.camera,n=t.userData.f;return{o:t.position.toArray(),d:new V((i-Cn/2)/n,(xn/2-e)/n,-1).applyQuaternion(t.quaternion).toArray()}}function td(){let{width:i,height:e}=_n;return qf.drawImage(xt,0,0,i,e),qf.getImageData(0,0,i,e)}function nd(i,e){try{vn=new al(td(),i,e),Vr=0,xl=-1,Si=!1,yl=0}catch(t){vn=null,Vn=[],Qf(t.message,3)}}function _l(){Gr||(Gr=gt),Si=!0,gt-Gr>1.35&&(rt&&li(),Vr=0,rt=!1)}function $_(){if(ct!=="marker"&&!vn||gt-oh<.033)return;if(xt.currentTime===xl){gt-gl>.24&&_l();return}xl=xt.currentTime,oh=gt;let i=td(),e;if(ct==="marker"){let t=K_.detect(i).find(n=>n.id===23&&n.hammingDistance<=2);t&&(e=Hs(t.corners,i.width,i.height,.16,.151),e?.error>3&&(e=null))}else e=vn.track(i);if(!e){_l();return}if(Vr&&An.raw){let t=e.p.distanceTo(An.raw.p),n=e.q.angleTo(An.raw.q),r=jo.clamp(Math.max(t*65,n*75),.32,1);e.p=An.raw.p.clone().lerp(e.p,r),e.q=An.raw.q.clone().slerp(e.q,r)}if(An.register(e),!rt)uh(),Vr++,rt=Vr>=2;else{let t=Math.max(.001,gt-gl),n=1-Math.exp(-t*13);Ut.camera.position.lerp(e.p,n),Ut.camera.quaternion.slerp(e.q,n)}gl=gt,Gr=0,rt&&(Si=!1)}function j_(){return $c(_n.width,_n.height).map(e=>Lt.point({x:e.x/_n.width,y:e.y/_n.height}))}fe("lock").onclick=()=>{if(!rt){if(vn){vn=null,Vn=[],Si=!1;return}if(ct==="manual"){Vn=[];return}ct==="seat"&&xt.readyState>=2&&nd($c(_n.width,_n.height),.68)}};async function Q_(){if(!(wi||sh)){Qi="\u6B63\u5728\u8F7D\u5165\u53CC\u624B\u8BC6\u522B",sh=!0;try{wi=await Q.createVision(i=>{Qi="\u53CC\u624B\u8BC6\u522B "+i+"%"},2),Qi=""}catch(i){Qi="\u624B\u52BF\u8F7D\u5165\u5931\u8D25 \xB7 \u53EF\u89E6\u5C4F",console.error(i)}finally{sh=!1}}}function ev(i,e,t){if(!e||e.length!==21)return;let n=0,r=0;for(let[s,o]of[[0,5],[0,9],[0,17],[5,17],[5,9],[9,17],[0,13]])for(let l of["x","y"]){let c=l==="x"?Cn/2:xn/2,h=(i[s][l]-c)/t,u=(i[o][l]-c)/t;n+=(h-u)*(e[s][l]-e[o][l]-h*e[s].z+u*e[o].z),r+=(h-u)**2}let a=n/r;if(a>.11&&a<2.4)return e.map(s=>a+s.z)}function tv(){let i=wi.sample(xt,Lt,gt*1e3);i&&(ln?Ge.tracks=i.slice(0,2).map(e=>{let t=e.points.map(r=>({...Lt.point(r),z:r.z*Lt.width})),n=(Math.hypot(t[0].x-t[9].x,t[0].y-t[9].y)+Math.hypot(t[5].x-t[17].x,t[5].y-t[17].y))/2;return{p:t,side:e.side,span:n,time:gt,pinched:!1,target:null,cursor:{x:(t[4].x+t[8].x)/2,y:(t[4].y+t[8].y)/2}}}):Ge.observe(i.map(e=>{let t=e.points.map(n=>({...Lt.point(n),z:n.z*Lt.width}));return{p:t,r:t.map(n=>bl(n.x,n.y)),side:e.side,estimated:ev(t,e.world,Ut.camera.userData.f)}}),gt),pl&&Ut.hand.capture(xt,Lt,Cn,xn,Ge.tracks,gt,!1))}function ch(){xt.srcObject?.getTracks().forEach(i=>i.stop()),xt.srcObject=null,xt.style.visibility="hidden",Lt=null}function Kf(){if(!Be)return"";let i=Be.game;return i.phase==="opening-claim"?"\u5F00\u5C40\u5224\u5B9A":i.phase==="draw"?i.turn===Be.humanSeat?"\u7B49\u5F85\u6478\u724C":"AI \u6478\u724C":i.phase==="discard"?i.turn===Be.humanSeat?"\u4F60\u7684\u56DE\u5408":"AI \u51FA\u724C":i.phase==="claim"?"\u78B0\u6760\u5224\u5B9A":i.phase==="rob-kong"?"\u62A2\u6760\u5224\u5B9A":i.phase==="finished"?i.winner==null?"\u6D41\u5C40":"\u672C\u5C40\u7ED3\u675F":i.phase}function nv(i,e,t,n,r,a=0,s=0,o=null){i.id=e,i.x=t,i.z=n,i.y=r,i.turn=a,i.face=s,i.h=s===0?.0225:.011,i.w=a%2?s===0?.011:.0225:.0165,i.l=a%2?.0165:s===0?.011:.0225,i.vx=i.vy=i.vz=0,i.owner=null,i.transition=null,o&&vl.set(i.n,o)}function yn(){if(!Be?.game)return;let i=Be.game,e=Ge.tiles.slice().sort((c,h)=>c.n-h.n);vl.clear();let t=0,n=(c,h,u,f,p=0,x=0,m=null)=>{let g=e[t++];return g&&nv(g,c,h,u,f,p,x,m),g},r=[(c,h)=>({x:(c-(h-1)/2)*.034+(h===14&&c===h-1?.012:0),z:.39,y:.0233,turn:0,pose:0}),(c,h)=>({x:.39,z:-(c-(h-1)/2)*.034,y:.0118,turn:1,pose:1}),(c,h)=>({x:-(c-(h-1)/2)*.034,z:-.39,y:.0118,turn:2,pose:1}),(c,h)=>({x:-.39,z:(c-(h-1)/2)*.034,y:.0118,turn:3,pose:1})];for(let c of i.players){let h=r[c.seat];c.hand.forEach((u,f)=>{let p=h(f,c.hand.length);n(u,p.x,p.z,p.y,p.turn,p.pose,{zone:"hand",seat:c.seat,tile:u})})}for(let c of i.players){let h=c.seat,u=h;c.discards.forEach((f,p)=>{let x=Math.floor(p/6),m=p%6,g,d;h===0?(g=(m-2.5)*.034,d=.12+x*.034):h===2?(g=(2.5-m)*.034,d=-.12-x*.034):h===1?(g=.12+x*.034,d=(2.5-m)*.034):(g=-.12-x*.034,d=(m-2.5)*.034),n(f,g,d,.0233,u,0,{zone:"discard",seat:h,tile:f})})}for(let c of i.players)c.melds.forEach((h,u)=>{let f=h.type==="pong"?3:4;for(let p=0;p<f;p++){let x,m,g=c.seat;c.seat===0?(x=-.3+u*.14+p*.034,m=.33):c.seat===2?(x=.3-u*.14-p*.034,m=-.33):c.seat===1?(x=.33,m=.3-u*.14-p*.034):(x=-.33,m=-.3+u*.14+p*.034),n(h.tile,x,m,.0233,g,0,{zone:"meld",seat:c.seat,tile:h.tile})}});for(let c of i.players)c.flowers.forEach((h,u)=>{let f,p;c.seat===0?(f=.31,p=.37-u*.024):c.seat===2?(f=-.31,p=-.37+u*.024):c.seat===1?(f=.37-u*.024,p=-.31):(f=-.37+u*.024,p=.31),n(h,f,p,.0233,c.seat,0,{zone:"flower",seat:c.seat,tile:h})});let a=[];i.goldIndicators.forEach((c,h)=>{let u=n(c,(h-(i.goldIndicators.length-1)/2)*.036,0,.047,0,0,{zone:"gold",tile:c});u&&a.push(u)}),i.pendingKong&&n(i.pendingKong.tile,.055,0,.0233,0,0,{zone:"pending-kong",tile:i.pendingKong.tile});let s=i.wall,o=Math.ceil(s.length/4),l=Math.ceil(o/2);s.forEach((c,h)=>{let u=Math.min(3,Math.floor(h/Math.max(1,o))),f=h-u*o,p=Math.floor(f/2),x=f%2,m=(p-(l-1)/2)*.034,g,d,_;u===0?(g=m,d=-.272,_=2):u===1?(g=.272,d=-m,_=1):u===2?(g=-m,d=.272,_=0):(g=-.272,d=m,_=3),n(c,g,d,.0118+x*.022,_,1,{zone:"wall",tile:c})}),Ge.grips.clear(),Ge.tracks=[],Ge.selected=a,Ge.four=!1,Ge.note="",Ge.sound="",Ge.idle=!0,t!==144&&console.warn("\u9F99\u5CA9\u9EBB\u5C06\u724C\u9762\u6620\u5C04\u6570\u91CF\u5F02\u5E38",t,"/ 144")}function Rn(){if(!Be)return;let i=Be.snapshot(),e=["\u4E1C","\u5357","\u897F","\u5317"];fe("mahjong-score").textContent="\u7B2C"+i.round+"\u5C40\u3000"+i.totalScores.map((r,a)=>e[a]+(a===i.dealer?"\u5E84":"\u5BB6")+" "+r).join("\u3000")+"\u3000\u724C\u5899 "+i.wallCount+"\u3000\u91D1 "+(i.goldFaces||[]).map(kr).join("/");let t=i.message||"";i.phase==="discard"&&i.turn===i.humanSeat?t+=" \xB7 \u70B9\u51FB\u9762\u524D\u7684\u724C\u6253\u51FA":i.phase==="draw"&&i.turn===i.humanSeat?t+=" \xB7 \u8BF7\u6478\u724C":i.phase==="finished"&&(t+=i.winner==null?" \xB7 \u6D41\u5C40":" \xB7 "+e[i.winner]+"\u5BB6\u83B7\u80DC "+(i.winSettlement?.multiplier??"")+"\u500D"),fe("mahjong-message").textContent=t,fe("mahjong-start").hidden=!!ln,fe("mode-half").hidden=!!ln,fe("mode-full").hidden=!!ln,fe("mahjong-draw").hidden=!(i.phase==="draw"&&i.turn===i.humanSeat),fe("mahjong-win").hidden=!(i.humanWin||["opening-claim","rob-kong"].includes(i.pendingPrompt)),fe("mahjong-win").textContent=i.pendingPrompt==="opening-claim"?"\u62A2\u91D1 / \u80E1\u724C":i.pendingPrompt==="rob-kong"?"\u62A2\u6760\u80E1":"\u81EA\u6478",fe("mahjong-pong").hidden=!(i.pendingPrompt==="claim"&&i.humanClaim?.pong),fe("mahjong-kong").hidden=!(i.pendingPrompt==="claim"&&i.humanClaim?.kong)&&!i.humanKongs.length,fe("mahjong-pass").hidden=!["opening-claim","claim","rob-kong"].includes(i.pendingPrompt),fe("mahjong-next").hidden=i.phase!=="finished";let n=fe("mahjong-kong-menu");n.replaceChildren(),n.hidden=!0,fe("mahjong-help").textContent=Be.mode==="half"?"\u534A\u81EA\u6478\uFF1A\u53EF\u78B0\u6760\u3001\u53EF\u62A2\u6760\u80E1\uFF1B\u62A2\u6760\u80E1\u6682\u63092\u500D\uFF0C\u6760/\u82B1\u5206\u5F85\u786E\u8BA4\u3002":"\u5168\u81EA\u6478\uFF1A\u4E24\u5F20\u4E0D\u540C\u91D1\uFF0C\u53EA\u80FD\u6697\u6760\u548C\u81EA\u6478\uFF1B4/5/6\u91D1\u5012\u6682\u63094/8/16\u500D\uFF0C\u6760/\u82B1\u5206\u5F85\u786E\u8BA4\u3002"}function Gn(i=360){kn&&clearTimeout(kn),!(!rt||Ti.open||fe("guide").open||!ln||!Be||Be.game.phase==="finished"||Be.pendingPrompt)&&(["draw","discard"].includes(Be.game.phase)&&Be.game.turn===Be.humanSeat||(kn=setTimeout(()=>{if(kn=null,!rt||Ti.open||fe("guide").open||!ln||!Be)return;let e=Be.stepAI();yn(),Rn(),e!=="human-input"&&Be.game.phase!=="finished"&&!Be.pendingPrompt&&Gn(e==="ai-draw"?520:360)},i)))}function iv(){if(!rt){fe("mahjong-message").textContent="\u8BF7\u5148\u5B8C\u6210\u5B9E\u666F\u5B9A\u4F4D\uFF0C\u6216\u9009\u62E9\u89E6\u5C4F\u7EC3\u4E60\u6A21\u5F0F\u3002";return}kn&&clearTimeout(kn),ln=!0,Be=new dl({mode:hh,humanSeat:0}),Be.start(),li(),tr=gt,document.body.classList.add("mahjong-playing"),yn(),Rn(),Gn(420)}function rv(){kn&&clearTimeout(kn),kn=null,Be=null,ln=!1,vl.clear(),document.body.classList.remove("mahjong-playing"),fe("mahjong-panel").hidden=!0,fe("mahjong-start").hidden=!1,fe("mode-half").hidden=!1,fe("mode-full").hidden=!1;for(let i of["mahjong-draw","mahjong-win","mahjong-pong","mahjong-kong","mahjong-pass","mahjong-next"])fe(i).hidden=!0;fe("mahjong-kong-menu").hidden=!0,Ge.sit(),Ge.idle=!1,fe("deal").textContent="\u6D17\u724C",tr=gt,Ml()}function sv(i){let e=Ge.pick(i,0);if(!e)return;let t=vl.get(e.n);t?.zone==="hand"&&t.seat===Be.humanSeat&&(Be.humanDiscard(t.tile)?(yn(),Rn(),Gn(420)):fe("mahjong-message").textContent=Be.game.isWild(t.tile)?"\u91D1\u724C\u6216\u767D\u677F\u4E0D\u80FD\u76F4\u63A5\u6253\u51FA\u3002":"\u73B0\u5728\u4E0D\u80FD\u6253\u51FA\u8FD9\u5F20\u724C\u3002")}async function id(i){if(!ah){if(Wr.unlock(),fe("error").textContent="",i==="practice"){ch(),ct=i,Hr(),Ti.close();return}ah=!0;try{if(!navigator.mediaDevices?.getUserMedia)throw Error("\u8BF7\u7528 Safari \u6253\u5F00 HTTPS \u7F51\u9875");(!xt.srcObject||xt.srcObject.getVideoTracks()[0]?.readyState!=="live")&&(xt.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1})),await xt.play(),ct=i,xt.style.visibility="visible",Hr(),Ti.close(),Q_()}catch(e){ch(),ct="practice",Hr(),fe("error").textContent=e.name==="NotAllowedError"?"\u76F8\u673A\u672A\u83B7\u5141\u8BB8\uFF0C\u8BF7\u5728 Safari \u7684\u7F51\u7AD9\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\u3002":"\u65E0\u6CD5\u6253\u5F00\u76F8\u673A \xB7 "+e.message}finally{ah=!1}}}function Jf(i,e,t){At.beginPath(),At.arc(i.x,i.y,t,0,Math.PI*2),At.strokeStyle=e,At.lineWidth=2.5,At.stroke()}function av(){document.body.classList.toggle("calibrating",!rt&&ct==="manual");let i=Ti.open||fe("guide").open;if(ln&&Be){document.body.classList.add("mahjong-playing");let s=Be.game;fe("lock").hidden=!0,fe("out").disabled=!0,fe("one").disabled=!0,fe("four").disabled=!0,fe("tip").textContent=s.phase==="discard"&&s.turn===Be.humanSeat?"\u70B9\u51FB\u9762\u524D\u7684\u9EBB\u5C06\u724C\u6253\u51FA":s.phase==="draw"&&s.turn===Be.humanSeat?"\u70B9\u51FB\u300C\u6478\u724C\u300D":Be.message||Kf(),fe("state").textContent="\u9F99\u5CA9\u9EBB\u5C06 \xB7 "+Kf()+" \xB7 \u724C\u5899 "+s.wall.length,document.body.classList.toggle("playing",rt&&!i);return}document.body.classList.remove("mahjong-playing");let e=ct==="practice"?"\u89E6\u5C4F\u7EC3\u4E60":ct==="marker"?"\u5B9A\u4F4D\u5361":"\u684C\u9762\u8DDF\u8E2A";fe("lock").hidden=rt||ct==="marker"||ct==="practice"||!!vn&&!Si,fe("lock").textContent=vn?"\u91CD\u65B0\u5B9A\u4F4D":ct==="manual"?"\u91CD\u9009\u56DB\u89D2":"\u56FA\u5B9A\u5728\u8FD9\u91CC",document.body.classList.toggle("placing",!rt);let t=ct==="practice"?"\u70B9\u724C\u9009\u4E2D \xB7 \u62D6\u52A8\u53E0\u724C \xB7 \u70B9\u4E2D\u592E\u6447\u9AB0":Qi||"\u634F\u5408\u6293\u724C \xB7 \u8F6C\u8155\u7FFB\u724C\u6216\u7ACB\u724C";if(!rt&&ct==="seat"&&!vn&&Lt)t="\u628A\u865A\u7EBF\u6846\u5BF9\u51C6\u6709\u7EB9\u7406\u7684\u6C34\u5E73\u684C\u9762\uFF0C\u624B\u5148\u79FB\u5F00",At.save(),At.beginPath(),j_().forEach((s,o)=>o?At.lineTo(s.x,s.y):At.moveTo(s.x,s.y)),At.closePath(),At.fillStyle="#72ffda1c",At.fill(),At.strokeStyle="#b9ffea",At.setLineDash([7,5]),At.lineWidth=2,At.stroke(),At.restore();else if(!rt&&ct==="manual"&&!vn){t="\u70B9\u9009\u65B9\u5F62\u684C\u9762\u7684"+["\u5DE6\u4E0A\u89D2","\u53F3\u4E0A\u89D2","\u53F3\u4E0B\u89D2","\u5DE6\u4E0B\u89D2"][Vn.length]+"\u3000"+(Vn.length+1)+"/4";for(let s of Vn)Jf(s,"#f9cd7a",7)}else rt||(t=ct==="marker"?"\u8BF7\u5BF9\u51C6\u684C\u9762\u4E2D\u5FC3\u7684\u5B9A\u4F4D\u5361\uFF0C\u9732\u51FA\u56DB\u89D2":Si?"\u8DDF\u8E2A\u6682\u5931 \xB7 \u6B63\u5728\u4FDD\u7559\u4E0A\u6B21\u4F4D\u7F6E":"\u6B63\u5728\u786E\u8BA4\u684C\u9762");let n=[...Ge.grips.values()],r=n.some(s=>s.dock);fe("stand").classList.toggle("dock",r),fe("out").disabled=!rt||n.length>1||(n[0]?.group.length??Ge.selected.length)!==1;for(let s of["one","four"])fe(s).disabled=!!n.length;fe("tip").textContent=!rt&&Si?t:r?"\u677E\u624B\u6446\u5230\u9762\u524D":gt<yl?jf:!rt||Qi&&ct!=="practice"?t:"",document.body.classList.toggle("playing",rt&&!i);let a=[...Ge.grips.values()].reduce((s,o)=>s+o.group.length,0);if(fe("state").textContent=e+" \xB7 "+(rt?a?"\u624B\u6301 "+a+" \u5F20":ct==="practice"?"\u5DF2\u6293 "+Ge.count+" \u6B21":Ge.tracks.length+" \u53EA\u624B":"\u5B9A\u4F4D\u4E2D"),!i){for(let s of Ge.tracks)if(s.target&&!s.pinched&&gt-s.time<.14){let o=!Ge.four||Ge.quartet(s.target).length===4;Jf(s.cursor,o?"#ffcd60":"#f59386",6)}}}function rd(i){gt=i/1e3;let e=Math.min(.07,gt-Yf);Yf=gt,At.clearRect(0,0,Cn,xn);let t=Ti.open||fe("guide").open;if(ct!=="practice"&&xt.readyState>=2&&Lt&&!t&&($_(),rt&&wi&&Gr===0&&gt-tr>.8))try{tv()}catch(n){wi.close(),wi=null,Qi="\u8BC6\u522B\u6682\u505C \xB7 \u91CD\u65B0\u5B9A\u4F4D\u53EF\u91CD\u8BD5",console.warn(n)}ct!=="practice"&&xt.readyState<2&&rt&&_l(),Ge.note&&(Qf(Ge.note,1.2),Ge.note=""),Ge.expire(gt),Ge.step(e),Ge.sound&&(Wr.play(Ge.sound),Ge.sound=""),rt?(Ut.hand.expire(Ge.tracks,gt),Ut.draw(Ge,e,.055*(1-jo.smoothstep(gt-tr,0,.8)),lh)):Zf&&Ut.renderer.clear(),Zf=rt,av(),ln&&Be&&rt&&!kn&&!Be.pendingPrompt&&Be.game.phase!=="finished"&&(!["draw","discard"].includes(Be.game.phase)||Be.game.turn!==Be.humanSeat)&&Gn(260),requestAnimationFrame(rd)}function ov(i){if(!(vn||!Lt)&&(Vn.push(i),Vn.length===4)){let e=Vn.map(t=>({x:((t.x-Cn/2)/Lt.width+.5)*_n.width,y:((t.y-xn/2)/Lt.height+.5)*_n.height}));nd(e,.964)}}er.onpointerdown=i=>{Wr.unlock();let e={x:i.clientX,y:i.clientY};if(!rt){ct==="manual"&&ov(e);return}if(gt-tr<.8)return;let t="tap"+i.pointerId,n=bl(e.x,e.y);if(ln){sv(n);return}let r=ri(n,.012);if(r&&Math.hypot(r.x,r.z)<.078){Ut.roll(),Wr.play("hit");return}Ge.grab(t,n)?(er.setPointerCapture(i.pointerId),$s.set(i.pointerId,{key:t,...e})):!Ge.note&&!Ge.pick(n)&&(ml=!ml,document.body.classList.toggle("minimal",!ml))};er.onpointermove=i=>{let e=$s.get(i.pointerId);e&&Ge.move(e.key,bl(i.clientX,i.clientY))};function lv(i){let e=$s.get(i.pointerId);if(!e)return;$s.delete(i.pointerId);let t=Ge.grips.get(e.key);t&&i.type==="pointerup"&&Math.hypot(i.clientX-e.x,i.clientY-e.y)>8&&(Ge.move(e.key,bl(i.clientX,i.clientY)),Ge.carry(t,.016,!0)),Ge.release(e.key,i.type==="pointerup")}er.onpointerup=er.onlostpointercapture=er.onpointercancel=lv;fe("setup").onclick=()=>{li(),Ti.showModal()};fe("help").onclick=()=>{li(),fe("guide").showModal()};fe("back").onclick=()=>fe("guide").close();fe("guide").addEventListener("close",()=>Gn(260));fe("start").addEventListener("close",()=>Gn(260));fe("perspective").onclick=()=>{!rt||ct!=="practice"||(li(),An.zoom=An.zoom===1?1.16:1,uh())};fe("matte").onclick=()=>{pl=!pl,Ut.hand.reset(),fe("matte").textContent=pl?"\u624B\u90E8\u906E\u6321\u5DF2\u5F00":"\u624B\u90E8\u906E\u6321\u5DF2\u5173"};for(let i of["seat","marker","manual","practice"])fe(i).onclick=()=>id(i);fe("mahjong").onclick=()=>{fe("mahjong-panel").hidden=!fe("mahjong-panel").hidden};fe("mahjong-hide").onclick=()=>fe("mahjong-panel").hidden=!0;fe("mode-half").onclick=()=>{hh="half",fe("mode-half").setAttribute("aria-pressed","true"),fe("mode-full").setAttribute("aria-pressed","false")};fe("mode-full").onclick=()=>{hh="full",fe("mode-full").setAttribute("aria-pressed","true"),fe("mode-half").setAttribute("aria-pressed","false")};fe("mahjong-start").onclick=iv;fe("mahjong-exit").onclick=rv;fe("mahjong-draw").onclick=()=>{Be&&Be.humanDraw(),yn(),Rn()};fe("mahjong-win").onclick=()=>{Be&&(Be.pendingPrompt==="opening-claim"?Be.humanOpeningWin():Be.pendingPrompt==="rob-kong"?Be.humanRobKong():Be.humanSelfDraw(),yn(),Rn())};fe("mahjong-pong").onclick=()=>{Be?.humanPong()&&(yn(),Rn())};fe("mahjong-pass").onclick=()=>{Be?.humanPass()&&(yn(),Rn(),Gn(280))};fe("mahjong-kong").onclick=()=>{if(!Be)return;if(Be.pendingPrompt==="claim"){Be.humanKongFromDiscard()&&(yn(),Rn());return}let i=Be.humanKongOptions();if(i.length===1){let e=i[0];e.type==="concealed"?Be.humanConcealedKong(e.tile):Be.humanAddedKong(e.tile),yn(),Rn(),Gn(320)}else if(i.length>1){let e=fe("mahjong-kong-menu");e.replaceChildren(),e.hidden=!1;for(let t of i){let n=document.createElement("button");n.textContent=(t.type==="concealed"?"\u6697\u6760 ":"\u8865\u6760 ")+t.tile,n.onclick=()=>{t.type==="concealed"?Be.humanConcealedKong(t.tile):Be.humanAddedKong(t.tile),e.hidden=!0,yn(),Rn(),Gn(320)},e.append(n)}}};fe("mahjong-next").onclick=()=>{Be?.nextRound()&&(yn(),Rn(),Gn(420))};function Ml(){fe("one").setAttribute("aria-pressed",String(!Ge.four)),fe("four").setAttribute("aria-pressed",String(Ge.four))}fe("one").onclick=()=>{Ge.choose(!1),Ml()};fe("four").onclick=()=>{Ge.choose(!0),Ml()};for(let i of["flip","stand","out"])fe(i).onclick=()=>{rt&&Ge.action(i)};fe("audio").onclick=()=>{fe("audio").textContent=Wr.toggle()?"\u97F3\u6548\u5F00":"\u97F3\u6548\u5173"};fe("deal").onclick=()=>{ln||!rt||gt-tr<.8||(li(),fe("deal").textContent==="\u53D1\u724C"?(Ge.sit(),fe("deal").textContent="\u6D17\u724C"):(Ge.reset(),lh=!lh,fe("deal").textContent="\u53D1\u724C"),tr=gt,Wr.play("hit"),Ml())};addEventListener("resize",()=>{Ut&&Hr()});xt.onresize=()=>{ct!=="practice"&&Hr()};document.addEventListener("visibilitychange",()=>{document.hidden?(li(),ct!=="practice"&&rt&&_l()):xt.srcObject&&xt.play().catch(()=>fe("setup").click())});addEventListener("pagehide",()=>{li(),ch(),wi?.close(),wi=null});addEventListener("pageshow",i=>{i.persisted&&id("practice")});try{Ut=Gf(er),Hr(),requestAnimationFrame(rd),Ti.showModal()}catch(i){fe("state").textContent="\u65E0\u6CD5\u542F\u52A8 3D\uFF0C\u8BF7\u542F\u7528 WebGL",console.error(i)}})();
