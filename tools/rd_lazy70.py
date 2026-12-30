import json,base64,numpy as np
J=json.load(open('/home/user/archies-world/archie.json'));BIN=base64.b64decode(J['buffers'][0]['b64'])
CT={5126:('<f4',4),5123:('<u2',2),5125:('<u4',4),5121:('u1',1)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];t,s=CT[a['componentType']];n=NC[a['type']];o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or n*s
    return np.array([np.frombuffer(BIN,t,n,o+k*st) for k in range(a['count'])])
M={}
for m in J['meshes']:
    p=m['primitives'][0];M[m['name']]={k:acc(v) for k,v in p['attributes'].items()};M[m['name']]['I']=acc(p['indices']).ravel()
names=[J['nodes'][j]['name'] for j in J['skins'][0]['joints']]
