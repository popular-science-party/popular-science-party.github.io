/* 「看專家的標本」參考連結（2026-11-29 整理）
   都是不用登入就能在 Sketchfab 上轉動觀看的真實標本 3D 掃描。
   kind：chunk＝像樣本組的碎塊（手標本）；crystal＝漂亮的晶體（博物館展示品）
   thumb：只有開放授權（CC0／CC BY／CC BY-NC）的才放縮圖，並標出作者；沒有授權標示的只放文字連結，不轉貼別人的圖。 */
(function(){
  const SF = 'https://sketchfab.com/3d-models/';
  const TH = (uid, a, b) => `https://media.sketchfab.com/models/${uid}/thumbnails/${a}/${b}.jpeg`;
  const r = (uid, title, by, lic, kind, thumb) => ({ url: SF + uid, title, by, lic, kind, thumb: thumb || '' });
  const UAIC = '羅馬尼亞雅西大學礦物博物館', OULU = '芬蘭奧盧大學虛擬地質礦物館', SNU = '韓國首爾大學沉積學研究室', STAR = '台灣 Star-Media（博物館藏品掃描）';
  const EDU = '芬蘭阿爾托大學 EDUROCK', MSU = '美國密西根州立大學', QUE = '加拿大皇后大學', PAL = '美國 Palomar 學院';

  window.MINERAL_REFS = {
    talc: [
      r('040f7a9d54104e6db063d99fb83537ef', '滑石', MSU, 'CC BY', 'chunk', TH('040f7a9d54104e6db063d99fb83537ef', 'b56f3918caa2405189c1c9fec77bc654', '27186be1302246c6bd9084f733e2e285')),
      r('4ae8a2762b5b4ba58ea206d07a0c11b0', '滑石', QUE, 'CC BY', 'chunk', TH('4ae8a2762b5b4ba58ea206d07a0c11b0', '25d88129946f4054b3bc9ea7f51d0eff', '3aeafe701bfe4c60944eeeb4cf82bed8')),
      r('4ff637a3897d4cc09879b128221a21bb', '滑石', '美國 Radford 大學', 'CC BY', 'chunk', TH('4ff637a3897d4cc09879b128221a21bb', '58921d6cf4164788996c1099c8ead337', '544a78f8d9204cba8881cdfe1624d282')),
      r('a9ed3405892848d7812a66ec2e0424f4', '滑石（芬蘭 Jormua）', OULU, '', 'chunk'),
      r('537a70a65abb46b9b20410698b110bd6', '滑石：地球上最軟的礦物', UAIC, '', 'crystal')
    ],
    gypsum: [
      r('d071ac85e5f14bc7bd039b927a2cd4bf', '石膏（透石膏）', PAL, 'CC BY', 'chunk', TH('d071ac85e5f14bc7bd039b927a2cd4bf', '753c8ef1cf1a4446b75be54941ff83aa', '40acd064e8a74172b1b41a47113e9067')),
      r('52e59415a87b4680861d2dc57efaa8dc', '石膏（透石膏）', MSU, 'CC BY', 'chunk', TH('52e59415a87b4680861d2dc57efaa8dc', 'ee07a7cd928a452fae3c8458b7fd16f2', '8107b987558a45eea15fc3b8c88544d8')),
      r('de785119fe014b5e998a17e0fdcf6850', '石膏', EDU, 'CC BY', 'chunk', TH('de785119fe014b5e998a17e0fdcf6850', 'fc33abb17dff4a378afd4462ccdb830a', '6e0d7c0d639846d29cc0e9df934564c2')),
      r('9db4023b3a1f41e8a775be223373e032', '石膏', '美國 Digital Atlas of Ancient Life', 'CC0', 'chunk', TH('9db4023b3a1f41e8a775be223373e032', 'c6fbdbd8d0734eb382e04646bae11a7e', 'a00807df20db4a4f8a4842e7ecffd64a')),
      r('74234cc30c384d5c8a5e6612f2da02a3', '石膏（教學標本 08）', SNU, '', 'chunk'),
      r('1d88aab4e197478e87e13242c97c99ef', '石膏：燕尾雙晶', UAIC, '', 'crystal')
    ],
    calcite: [
      r('08287e87deb74868a73556b8fe425405', '方解石（菱形解理塊）', PAL, 'CC BY', 'chunk', TH('08287e87deb74868a73556b8fe425405', 'adc95dbdc2524ca5bdf89dea60fb1a8f', 'b855c27095074cc0ad077dfe9d7fe3de')),
      r('f842f5c568af4b808ad309ba3a8db538', '方解石', EDU, 'CC BY', 'chunk', TH('f842f5c568af4b808ad309ba3a8db538', 'add2bca05843454aa76c531172de2526', 'f89fa5fa07074f7eb8ede2c33436b18c')),
      r('bc1bd994e8eb44e0baaaba59c299d825', '方解石單晶（解理很清楚）', '法國南錫國立地質學院', 'CC BY', 'chunk', TH('bc1bd994e8eb44e0baaaba59c299d825', '5f3fa6d5f144432b8845f13e32671b88', 'c693df55503e4325bf3a564f2f11f213')),
      r('84ba4145f97c40218a6d112497a46307', '方解石（教學標本 06）', SNU, '', 'chunk'),
      r('50a01373c77144caa5d71ee670aa5a2f', '方解石 P007096', STAR, '', 'chunk'),
      r('dafd1a8f714e4246afc727df7a3d93fe', '菱面體方解石晶體', UAIC, '', 'crystal'),
      r('bd2ba2f8b9624a04900b1288c89c790a', '方解石晶簇', '斯洛維尼亞自然史博物館', 'CC BY', 'crystal', TH('bd2ba2f8b9624a04900b1288c89c790a', 'c20192a8071c44a98f3e54f6b4de3cea', '289cd64e9efa4c6294903dd4e32b0ab2'))
    ],
    fluorite: [
      r('899b9a4b53654ee99ee5c183b7f8c25c', '螢石', '澳洲西澳地質教學（geotadamswa）', 'CC BY', 'chunk', TH('899b9a4b53654ee99ee5c183b7f8c25c', 'a10bd0e0c83a482c89fa2e375bc835bc', '6ff3ed7464da4316b3bd58b6b5526117')),
      r('5ed87d4487be495aac0a86632eb3880c', '螢石', '美國 Digital Atlas of Ancient Life', 'CC0', 'chunk', TH('5ed87d4487be495aac0a86632eb3880c', 'd015f08d6ac94f95b4494a56d20662b9', 'fadb8d694ffa47ed8b26ab3a300dfaa8')),
      r('8d1e4ac7632443d4a47b678c7b18463d', '螢石', EDU, 'CC BY', 'chunk', TH('8d1e4ac7632443d4a47b678c7b18463d', '206104499da34d6dbe221a41860ae3d9', '33996a4531ca45e1afe8a660bf4708b2')),
      r('a3b21320fe5e4505a01bdd0725803464', '瑩石 P006380', STAR, '', 'crystal'),
      r('f26a084b807d4a5eb2f41c362965ec7a', '螢石 P016588', STAR, '', 'crystal'),
      r('80dfb1f192c34f7eb489f2859ab5fab4', '八面體螢石', UAIC, '', 'crystal'),
      r('47dd41962118454388fbb36538f8eab6', '螢石晶體', '美國哈佛大學圖書館', 'CC BY', 'crystal', TH('47dd41962118454388fbb36538f8eab6', '17be1697b2d44ec0821a67307ee2d510', '7b03b3d3d9e844fcb4b41a8897027e89'))
    ],
    apatite: [
      r('1b6fb9670a754d00ad68e65e833083b2', '磷灰石', EDU, 'CC BY', 'chunk', TH('1b6fb9670a754d00ad68e65e833083b2', '84d8e62c17ad4dcc821c582dc022248b', '59049fbb4ec341e1a2b48d088b5bd02e')),
      r('16bded0034454d318c03d625d4f6252f', '磷灰石', '美國 Frank McMains', 'CC BY', 'chunk', TH('16bded0034454d318c03d625d4f6252f', '243b00e50b87459aa90f86f31d742186', '35e45b6b87df4f00b5b9bd4e9d174617')),
      r('554c3943cd83471ca2f95bc6103c8314', '磷灰石', QUE, 'CC BY', 'chunk', TH('554c3943cd83471ca2f95bc6103c8314', '2c89dc393d2d47c6b6b2d216163e9e37', 'e8b9c1efac7d4050aed22bb11654168a')),
      r('66581504cf894b72bc25b0eadef7e4e8', '形狀完整的磷灰石晶體', UAIC, '', 'crystal'),
      r('a2d899dc8635478aaec3baf44c2037bc', '磷灰石六角柱（加拿大安大略）', '美國 rocksandminerals', 'CC BY', 'crystal', TH('a2d899dc8635478aaec3baf44c2037bc', '9eccf4bbc13543e58dd2e30ab0d3deef', '2ceab05583c84e2ebd1899a03c645b39'))
    ],
    orthoclase: [
      r('f90e71cb04f64e69bca87d6f930a3631', '鉀長石（正長石）', PAL, 'CC BY', 'chunk', TH('f90e71cb04f64e69bca87d6f930a3631', '579007ebcd2d41409b2be755aeaa87dc', 'ba1156de3c144518b1fa25d34e762e32')),
      r('4c448a3506a747d68fc2a7d6860a16bf', '鉀長石', EDU, 'CC BY', 'chunk', TH('4c448a3506a747d68fc2a7d6860a16bf', 'e51fc3d21bf947f6a7fd21ffeea08ae4', 'fad181feb5d64223a9cf35d39027d2cc')),
      r('95c4fc9fe57140deaab8e2c8a4493876', '正長石', MSU, 'CC BY', 'chunk', TH('95c4fc9fe57140deaab8e2c8a4493876', '2aa5f172ea764401bd7a155a45f921b8', '4dfe29e279b34b9b8a0fdc87dac3c67e')),
      r('5e88ce0051e84b41972ef3a601bc9bc3', '鉀長石', QUE, 'CC BY', 'chunk', TH('5e88ce0051e84b41972ef3a601bc9bc3', 'f82f404c094840d1b9f0e0d61e304033', 'c5568aeedb2b4c07a876c533972ddafe')),
      r('b811230625a1427c8619ab49bb9cbe86', '正長石（教學標本 02）', SNU, '', 'chunk'),
      r('d3b594f6173649c28c41f2f75fda4b3f', '正長石：卡斯巴雙晶', UAIC, '', 'crystal'),
      r('8f3a88529df547c9bb50a811f9c81ece', '正長石晶體', '西班牙瓦倫西亞大學自然史博物館', 'CC BY', 'crystal', TH('8f3a88529df547c9bb50a811f9c81ece', '2f3ff57794ea49d58fe1b0b8cd1fcc3f', 'bb7a659e22a34dc3a721d46a2d83d9d8'))
    ],
    quartz: [
      r('40dbf45ad43b485fa9188a5507e8fed4', '石英（乳白色碎塊）', EDU, 'CC BY', 'chunk', TH('40dbf45ad43b485fa9188a5507e8fed4', 'c4181ee33419414387058c38c3d5b7e1', '24dc05d329394b1dac3456aee7d65d80')),
      r('0a3f91fc0d6240a0be9afd457add3f71', '乳白石英', '美國 Radford 大學', 'CC BY', 'chunk', TH('0a3f91fc0d6240a0be9afd457add3f71', '39781211b62540e1a6cbfab5c81fe90e', '7d38a60688374bb9ac759647acd89a40')),
      r('20d62c09f6094a489c59d836eb99f915', '乳白石英（芬蘭 Paltamo）', OULU, '', 'chunk'),
      r('43a1d333822a420faf094b4ed7acd697', '石英（教學標本 01）', SNU, '', 'chunk'),
      r('f8be0d8c08fb4486934a21825523e4ce', '石英晶體', UAIC, '', 'crystal'),
      r('a0674ccb58c1422ea3ca48349ac36606', '石英晶體（芬蘭 Ruka）', OULU, '', 'crystal'),
      r('d497a9fb3b0e4276abb83c14130f91da', '石英晶體', '西班牙瓦倫西亞大學自然史博物館', 'CC BY', 'crystal', TH('d497a9fb3b0e4276abb83c14130f91da', 'cff5760e2dbc4550973c5ce4e8454b4e', 'd28f729fb6554a83835b0d2b06bab76a'))
    ],
    topaz: [
      r('c11a40776a504992badd764c29fe7019', '黃玉（德國 Schneckenstein）', '德國 outcropwizard', 'CC BY', 'chunk', TH('c11a40776a504992badd764c29fe7019', '5950c220158f4da0aaac5b296e2981ee', '8410fd70723542778dff89193e7f43cd')),
      r('a30c9073f8ed4f0a8ab653dc84a672e5', '黃玉', EDU, 'CC BY', 'chunk', TH('a30c9073f8ed4f0a8ab653dc84a672e5', 'c015122fe6c5401f946397475f65dac3', '03437f3aac994fb29377c0cdd94d7d60')),
      r('2133c8f1e93344f4adbd95ce2fc2a2fa', '黃玉（芬蘭 Viitaniemi）', OULU, '', 'chunk'),
      r('c8e66ba6a343429e9107bd3021990d9a', '淡藍色透明黃玉', UAIC, '', 'crystal'),
      r('48e435afc22745b2917a5e1b9093ab51', '黃玉（波昂大學礦物博物館）', '德國 outcropwizard', 'CC BY', 'crystal', TH('48e435afc22745b2917a5e1b9093ab51', '3cab8fa40ff746d6b9fbb0a0e8d1f937', 'ab0b3b9dc1eb43dc9750f692556b1dea'))
    ],
    corundum: [
      r('26b124550bc047b58d1f23839ff0dde5', '剛玉（桶狀六角柱）', MSU, 'CC BY', 'chunk', TH('26b124550bc047b58d1f23839ff0dde5', '2efa74228bcc4b04a77d024b3f9c8458', '03f00764d499454c8753a38e291f5f52')),
      r('bd89d895f180488fb4ffdb64674b8e76', '剛玉', QUE, 'CC BY', 'chunk', TH('bd89d895f180488fb4ffdb64674b8e76', '88d089c4dbb9474eafdf55721ba66fd9', '8ea64b83d62947879176945d227ec40a')),
      r('4aa86a59f3354b8196df733f76061e1b', '剛玉（馬達加斯加）', OULU, '', 'chunk'),
      r('f79f4cb3faa14d8eb1f6db3051141bf1', '剛玉（粉紅藍寶石／紅寶石）', UAIC, '', 'crystal'),
      r('9d0e5a14411544e58cc5bbecead5ff35', '藍寶石（剛玉的一種）', '美國 rocksandminerals', 'CC BY', 'crystal', TH('9d0e5a14411544e58cc5bbecead5ff35', '748402b2b30342028db324b3c3ecc61a', '0b60973e5a894c03a47dd6e68032ffb2'))
    ],
    diamond: [
      r('7d49a526d6b94f3088532319994bef5e', '鑽石（已切磨成圓形明亮式）', UAIC, '', 'crystal')
    ]
  };
  /* 整套對照：同一個博物館的摩氏硬度表 1～10 */
  window.MINERAL_REFS_SET = { url: 'https://sketchfab.com/MineralogyPetrographyMuseum/collections/mohs-hardness-scale-96011c2f729947b9b504eab50515dc1e', title: '摩氏硬度表 1～10 整套標本', by: UAIC };
})();
