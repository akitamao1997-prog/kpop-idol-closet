import { useState } from 'react';
import Head from 'next/head';
import { client } from '../libs/client';

// ▼▼ アイドルデータ (IDOL_TREE) ▼▼
const IDOL_TREE = {
    "HYBE": { 
        type: "label", 
        children: { 
            "BIGHIT MUSIC": {
                "BTS": ["RM", "Jin", "SUGA", "j-hope", "Jimin", "V", "Jungkook"],
                "TXT": ["Soobin", "Yeonjun", "Beomgyu", "Taehyun", "Huening Kai"]
            },
            "SOURCE MUSIC": {
                "LE SSERAFIM": ["Sakura", "Chaewon", "Yunjin", "Kazuha", "Eunchae"],
                "GFRIEND": ["Sowon", "Yerin", "Eunha", "Yuju", "SinB", "Umji"]
            },
            "ADOR": { "NewJeans": ["Minji", "Hanni", "Danielle", "Haerin", "Hyein"] },
            "BELIFT LAB": {
                "ENHYPEN": ["Heeseung", "Jay", "Jake", "Sunghoon", "Sunoo", "Jungwon", "Ni-ki"],
                "ILLIT": ["Yunah", "Minju", "Moka", "Wonhee", "Iroha"]
            },
            "PLEDIS": {
                "SEVENTEEN": ["S.Coups", "Jeonghan", "Joshua", "Jun", "Hoshi", "Wonwoo", "Woozi", "The8", "Mingyu", "DK", "Seungkwan", "Vernon", "Dino"],
                "fromis_9": ["Saerom", "Hayoung", "Jiwon", "Jisun", "Seoyeon", "Chaeyoung", "Nagyung", "Jiheon"], 
                "TWS": ["Shinyu", "Dohoon", "Youngjae", "Hanjin", "Jihoon", "Kyungmin"]
            },
            "KOZ": { "BOYNEXTDOOR": ["Jaehyun", "Sungho", "Riwoo", "Taesan", "Leehan", "Woonhak"] } 
        } 
    },
    "SM": { 
        type: "group", 
        children: {
            "aespa": ["Karina", "Giselle", "Winter", "Ningning"],
            "RIIZE": ["Shotaro", "Eunseok", "Sungchan", "Wonbin", "Sohee", "Anton"],
            "NCT": ["Taeyong", "Taeil", "Johnny", "Yuta", "Kun", "Doyoung", "Ten", "Jaehyun", "Winwin", "Jungwoo", "Mark", "Xiaojun", "Hendery", "Renjun", "Jeno", "Haechan", "Jaemin", "Yangyang", "Chenle", "Jisung", "Sion", "Riku", "Yushi", "Daeyoung", "Sakuya", "Ryo"], 
            "Red Velvet": ["Irene", "Seulgi", "Wendy", "Joy", "Yeri"],
            "BoA": ["BoA"], 
            "TVXQ": ["Yunho", "Changmin"], 
            "SUPER JUNIOR": ["Leeteuk", "Heechul", "Yesung", "Shindong", "Eunhyuk", "Donghae", "Siwon", "Ryeowook", "Kyuhyun"], 
            "Girls' Generation": ["Taeyeon", "Sunny", "Tiffany", "Hyoyeon", "Yuri", "Sooyoung", "Yoona", "Seohyun"], 
            "SHINee": ["Onew", "Key", "Minho", "Taemin"], 
            "EXO": ["Xiumin", "Suho", "Baekhyun", "Chen", "Chanyeol", "D.O.", "Kai", "Sehun"], 
            "Taeyeon": ["Taeyeon"]
        } 
    },
    "JYP": { 
        type: "group", 
        children: {
            "TWICE": ["Nayeon", "Jeongyeon", "Momo", "Sana", "Jihyo", "Mina", "Dahyun", "Chaeyoung", "Tzuyu"],
            "Stray Kids": ["Bang Chan", "Lee Know", "Changbin", "Hyunjin", "Han", "Felix", "Seungmin", "I.N"],
            "ITZY": ["Yeji", "Lia", "Ryujin", "Chaeryeong", "Yuna"],
            "NMIXX": ["Lily", "Haewon", "Sullyoon", "Bae", "Jiwoo", "Kyujin"],
            "NiziU": ["Mako", "Rio", "Maya", "Riku", "Ayaka", "Mayuka", "Rima", "Miihi", "Nina"],
            "Wonder Girls": ["Yubin", "Yeeun", "Sunmi", "Hyerim"], 
            "miss A": ["Fei", "Jia", "Min", "Suzy"], 
            "2PM": ["Jun. K", "Nichkhun", "Taecyeon", "Wooyoung", "Junho", "Chansung"], 
            "DAY6": ["Sungjin", "Young K", "Wonpil", "Dowoon"], 
            "Xdinary Heroes": ["Gunil", "Jungsu", "Gaon", "O.de", "Jun Han", "Jooyeon"], 
            "VCHA": ["Lexi", "Camila", "Kendall", "Savanna", "KG", "Kaylee"], 
            "NEXZ": ["Tomoya", "Yu", "Haru", "So Geon", "Seita", "Hyui", "Yuki"], 
            "GOT7": ["Jay B", "Mark", "Jackson", "Jinyoung", "Youngjae", "BamBam", "Yugyeom"]
        } 
    },
    "YG": { 
        type: "group", 
        children: { 
            "BLACKPINK": ["Jisoo", "Jennie", "Rosé", "Lisa"], 
            "BABYMONSTER": ["Ruka", "Pharita", "Asa", "Ahyeon", "Rami", "Rora", "Chiquita"],
            "TREASURE": ["Hyunsuk", "Jihoon", "Yoshi", "Junkyu", "Jaehyuk", "Asahi", "Doyoung", "Haruto", "Jeongwoo", "Junghwan"], 
            "BIGBANG": ["G-Dragon", "Taeyang", "Daesung"], 
            "2NE1": ["Bom", "Dara", "CL", "Minzy"], 
            "WINNER": ["Yoon", "Jinu", "Hoony", "Mino"], 
            "AKMU": ["Chanhyuk", "Suhyun"] 
        } 
    },
    "STARSHIP": { 
        type: "group", 
        children: { 
            "IVE": ["Yujin", "Gaeul", "Rei", "Wonyoung", "Liz", "Leeseo"], 
            "MONSTA X": ["Shownu", "Minhyuk", "Kihyun", "Hyungwon", "Joohoney", "I.M"], 
            "CRAVITY": ["Serim", "Allen", "Jungmo", "Woobin", "Wonjin", "Minhee", "Hyeongjun", "Taeyoung", "Seongmin"], 
            "WJSN": ["Exy", "Seola", "Bona", "Soobin", "Luda", "Dawon", "Eunseo", "Yeoreum", "Dayoung", "Yeonjung"]
        } 
    },
    "CUBE": { 
        type: "group", 
        children: { 
            "(G)I-DLE": ["Soyeon", "Miyeon", "Minnie", "Yuqi", "Shuhua"], 
            "LIGHTSUM": ["Sangah", "Chowon", "Nayoung", "Hina", "Juhyeon", "Yujeong"], 
            "NOWADAYS": ["Hyeonbin", "Yoon", "Yeonwoo", "Jinhyuk", "Siyun"] 
        } 
    },
    "WAKEONE": { 
        type: "group", 
        children: { 
            "ZEROBASEONE": ["Hao", "Hanbin", "Matthew", "Ricky", "Gunwook", "Taerae", "Gyuvin", "Jiwoong", "Yujin"], 
            "Kep1er": ["Yujin", "Xiaoting", "Chaehyun", "Dayeon", "Hikaru", "Huening Bahiyyih", "Youngeun"], 
            "izna": ["Mai", "Jeemin", "Jiyoon", "Koko", "Sarang", "Jungeun", "Saebi"] 
        } 
    },
    "KQ": { 
        type: "group", 
        children: { 
            "ATEEZ": ["Hongjoong", "Seonghwa", "Yunho", "Yeosang", "San", "Mingi", "Wooyoung", "Jongho"], 
            "xikers": ["Minjae", "Junmin", "Sumin", "Jinsik", "Hyunwoo", "Junghoon", "Seeun", "Yujun", "Hunter", "Yechan"], 
            "Block B": ["Zico", "Taeil", "B-Bomb", "Jaehyo", "U-Kwon", "Park Kyung", "P.O"] 
        } 
    },
    "RBW": { 
        type: "group", 
        children: { 
            "MAMAMOO": ["Solar", "Moonbyul", "Wheein", "Hwasa"], 
            "ONEUS": ["Seoho", "Leedo", "Keonhee", "Hwanwoong", "Xion"], 
            "PURPLE KISS": ["Goeun", "Dosie", "Ireh", "Yuki", "Chaein", "Swan"], 
            "OH MY GIRL": ["Hyojung", "Mimi", "YooA", "Seunghee", "Yubin", "Arin"] 
        } 
    },
    "Other": { 
        type: "group", 
        children: { 
            "BTOB": ["Eunkwang", "Minhyuk", "Changsub", "Hyunsik", "Peniel", "Sungjae"], 
            "STAYC": ["Sumin", "Sieun", "Isa", "Seeun", "Yoon", "J"], 
            "tripleS": ["Seoyeon", "Hyerin", "Jiwoo", "Chaeyeon", "Yooyeon", "Soomin", "Nakyoung", "Yubin", "Kaede", "Dahyun", "Kotone", "Yeonji", "Nien", "Sohyun", "Xinyu", "Mayu", "Lynn", "Joobin", "Hayeon", "Shion", "Sullin", "Seoah", "Jiyeon", "Chaewon"], 
            "KISS OF LIFE": ["Julie", "Natty", "Belle", "Haneul"], 
            "The Boyz": ["Sangyeon", "Jacob", "Younghoon", "Hyunjae", "Juyeon", "Kevin", "New", "Q", "Haknyeon", "Sunwoo", "Eric"], 
            "Billlie": ["Moon Sua", "Suhyeon", "Haram", "Tsuki", "Sheon", "Siyoon", "Haruna"] 
        } 
    }
};

// ▼▼ カードコンポーネント（安全版） ▼▼
function ItemCard({ item }) {
    const [showItemImage, setShowItemImage] = useState(false);
    
    // 画像がない場合の対策
    const mainImage = item.image ? item.image.url : 'https://placehold.jp/ddd/999/300x300.png?text=No+Image';
    const hasItemImage = !!item.item_image;

    return (
        <div className="card">
            <div 
                className={`image-wrapper ${showItemImage ? 'show-item' : ''}`} 
                onClick={() => hasItemImage && setShowItemImage(!showItemImage)}
            >
                <img src={mainImage} className="card-image" alt={item.title} loading="lazy" />
                {hasItemImage && (
                    <img src={item.item_image.url} className="item-image-layer" alt="Item" />
                )}
                <span className="info-badge">{item.member}</span>
                {hasItemImage && <span className="toggle-hint">Tap!</span>}
            </div>
            <div className="card-content">
                <div>
                    <p className="group-name">{item.group || ''}</p>
                    <h2 className="card-title">{item.title}</h2>
                    <p className="brand-name">{item.brand_official || ''}</p>
                    {item.link_sns && (
                        <a href={item.link_sns} target="_blank" rel="noopener noreferrer" className="sns-link">
                            🔍 着用画像をみる
                        </a>
                    )}
                </div>
                <div className="btn-group">
                    {item.link_cheap && (
                        <a href={item.link_cheap} target="_blank" rel="noopener noreferrer" className="btn btn-cheap">
                            安く買う &rsaquo;
                        </a>
                    )}
                    {item.link_official && (
                        <a href={item.link_official} target="_blank" rel="noopener noreferrer" className="btn btn-official">
                            本物 &rsaquo;
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

// ▼▼ メインページコンポーネント ▼▼
export default function Home({ initialItems }) {
    const [searchText, setSearchText] = useState('');
    const [currentAgency, setCurrentAgency] = useState('All');
    const [currentLabel, setCurrentLabel] = useState(null); // レーベル選択用の新しい状態
    const [currentGroup, setCurrentGroup] = useState(null);
    const [currentMember, setCurrentMember] = useState(null);

    // フィルタリングロジック
    const filteredItems = initialItems.filter(item => {
        let matchAgency = (currentAgency === 'All') || (item.agency === currentAgency);
        if (currentAgency === 'Other' && currentGroup) matchAgency = true;

        let matchLabel = true;
        // HYBEなどでレーベルが選択されている場合、そのレーベル内のグループかチェック
        if (currentLabel) {
             const labelGroups = IDOL_TREE[currentAgency]?.children[currentLabel];
             if (labelGroups) {
                 matchLabel = Object.keys(labelGroups).includes(item.group);
             }
        }

        let matchGroup = true;
        if (currentGroup) matchGroup = item.group && (item.group.toLowerCase() === currentGroup.toLowerCase());

        let matchMember = true;
        if (currentMember) matchMember = item.member && (item.member.toLowerCase() === currentMember.toLowerCase());

        const searchTarget = `${item.group || ''} ${item.member || ''} ${item.title || ''} ${item.brand_official || ''}`.toLowerCase();
        
        return matchAgency && matchLabel && matchGroup && matchMember && searchTarget.includes(searchText.toLowerCase());
    });

    // 事務所選択時の処理
    const handleAgencySelect = (agency) => {
        setCurrentAgency(agency);
        setCurrentLabel(null); // リセット
        setCurrentGroup(null);
        setCurrentMember(null);
    };

    // レーベル選択時の処理（HYBE用）
    const handleLabelSelect = (label) => {
        setCurrentLabel(label);
        setCurrentGroup(null);
        setCurrentMember(null);
    };

    // グループ選択時の処理
    const handleGroupSelect = (group) => {
        setCurrentGroup(group);
        setCurrentMember(null);
    };

    // メンバー選択時の処理
    const handleMemberSelect = (member) => {
        setCurrentMember(member);
    };

    // ▼▼ 改良版：2段階メニュー表示（レーベル対応） ▼▼
    const renderSubFilters = () => {
        if (currentAgency === 'All' || !IDOL_TREE[currentAgency]) return null;

        const structure = IDOL_TREE[currentAgency];

        // Case 1: HYBEのように「レーベル」がある場合
        if (structure.type === 'label') {
            // レーベルがまだ選ばれていない時 → レーベル一覧を表示
            if (!currentLabel) {
                return (
                    <>
                        <div className="divider"></div>
                        <div className="filter-row">
                            {Object.keys(structure.children).map(labelName => (
                                <button
                                    key={labelName}
                                    className="filter-btn sub-btn"
                                    onClick={() => handleLabelSelect(labelName)}
                                >
                                    {labelName} &rsaquo;
                                </button>
                            ))}
                        </div>
                    </>
                );
            } 
            // レーベルが選ばれた時 → 「戻るボタン」と「グループ一覧」を表示
            else {
                return (
                    <>
                        <div className="divider"></div>
                        <div className="filter-row">
                            <button className="filter-btn sub-btn active" onClick={() => setCurrentLabel(null)}>
                                &lsaquo; {currentLabel}
                            </button>
                            <span style={{margin:'0 5px', color:'#ccc'}}>|</span>
                            {Object.keys(structure.children[currentLabel]).map(groupName => (
                                <button
                                    key={groupName}
                                    className={`filter-btn sub-btn ${currentGroup === groupName ? 'active' : ''}`}
                                    onClick={() => handleGroupSelect(groupName)}
                                >
                                    {groupName}
                                </button>
                            ))}
                        </div>
                    </>
                );
            }
        } 
        
        // Case 2: SMのように階層がない場合 → そのままグループ一覧を表示
        else {
            return (
                <>
                    <div className="divider"></div>
                    <div className="filter-row">
                        {Object.keys(structure.children).map(groupName => (
                            <button
                                key={groupName}
                                className={`filter-btn sub-btn ${currentGroup === groupName ? 'active' : ''}`}
                                onClick={() => handleGroupSelect(groupName)}
                            >
                                {groupName}
                            </button>
                        ))}
                    </div>
                </>
            );
        }
    };

    // メンバーフィルターの生成
    const renderMemberFilters = () => {
        if (!currentGroup) return null;

        let members = [];
        // データ構造からメンバーリストを探す
        if (IDOL_TREE[currentAgency]?.type === 'label') {
            // レーベル型の場合、現在のレーベルまたは全探索から探す
            if (currentLabel) {
                members = IDOL_TREE[currentAgency].children[currentLabel][currentGroup];
            } else {
                 // 検索などで直接グループが指定された場合の予備処理
                 for (const label in IDOL_TREE[currentAgency].children) {
                    if (IDOL_TREE[currentAgency].children[label][currentGroup]) {
                        members = IDOL_TREE[currentAgency].children[label][currentGroup];
                        break;
                    }
                }
            }
        } else if (IDOL_TREE[currentAgency]) {
            // グループ型の場合
            members = IDOL_TREE[currentAgency].children[currentGroup];
        }

        if (!members || members.length === 0) return null;

        return (
            <div className="filter-row" style={{ paddingTop: 0 }}>
                <button 
                    className={`filter-btn member-btn ${currentMember === null ? 'active' : ''}`}
                    onClick={() => handleMemberSelect(null)}
                >
                    All Members
                </button>
                {members.map(name => (
                    <button
                        key={name}
                        className={`filter-btn member-btn ${currentMember === name ? 'active' : ''}`}
                        onClick={() => handleMemberSelect(name)}
                    >
                        {name}
                    </button>
                ))}
            </div>
        );
    };

    return (
        <>
            <Head>
                <title>K-POP IDOL CLOSET | アイドルファッション特定</title>
                <meta name="description" content="K-POPアイドルの空港ファッションや私服を特定！本物から格安の類似アイテムまで紹介するファッション情報サイト。" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
            </Head>

            <header>
                <h1>IDOL CLOSET</h1>
                <div className="search-container">
                    <input 
                        type="text" 
                        className="search-box" 
                        placeholder="Search (Member, Brand...)" 
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>
                
                <div className="filter-row" id="agency-filters">
                    {['All', 'HYBE', 'SM', 'JYP', 'YG', 'STARSHIP', 'CUBE', 'WAKEONE', 'KQ', 'RBW', 'Other'].map(agency => (
                        <button 
                            key={agency}
                            className={`filter-btn ${currentAgency === agency ? 'active' : ''}`} 
                            onClick={() => handleAgencySelect(agency)}
                        >
                            {agency}
                        </button>
                    ))}
                </div>

                {renderSubFilters()}
                {renderMemberFilters()}
            </header>

            <div id="product-list">
                {filteredItems.length === 0 ? (
                    <div className="error-msg">該当アイテムが見つかりません</div>
                ) : (
                    filteredItems.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))
                )}
            </div>

            <footer>
                <p>
                    ※当サイトで紹介しているアイテムは、画像解析や独自のリサーチに基づいた推測を含みます。<br />
                    ※ご本人着用と100%同一であることを保証するものではありません。<br />
                    ※購入の際は、リンク先のショップページで詳細をご自身でご確認ください。
                </p>
            </footer>

            {/* CSSスタイル (styled-jsx) */}
            <style jsx global>{`
                * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
                body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; margin: 0; padding: 0; background-color: #fafafa; color: #262626; padding-bottom: 80px; }
                
                header { position: sticky; top: 0; z-index: 1000; background-color: rgba(255, 255, 255, 0.98); border-bottom: 1px solid #dbdbdb; padding: 10px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.03); }
                h1 { text-align: center; font-size: 16px; margin: 5px 0 10px 0; font-weight: 800; letter-spacing: -0.5px; }
                
                .search-container { padding: 0 15px 10px 15px; }
                .search-box { width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; background: #f0f0f0; font-size: 13px; outline: none; transition: 0.2s; }
                .search-box:focus { background: #fff; border-color: #333; }
                
                .filter-row { display: flex; overflow-x: auto; gap: 8px; padding: 0 15px 10px 15px; -ms-overflow-style: none; scrollbar-width: none; }
                .filter-row::-webkit-scrollbar { display: none; }
                .divider { height: 1px; background: #f0f0f0; margin: 0 15px 10px 15px; }
                
                .filter-btn { background: #fff; border: 1px solid #dbdbdb; border-radius: 20px; padding: 6px 14px; font-size: 12px; font-weight: 600; white-space: nowrap; cursor: pointer; color: #8e8e8e; transition: all 0.2s; }
                .filter-btn.active { background: #000; color: #fff; border-color: #000; }
                .sub-btn { font-size: 11px; padding: 5px 12px; background: #f9f9f9; }
                .sub-btn.active { background: #555; border-color: #555; color: #fff; }
                .member-btn { font-size: 11px; padding: 4px 10px; background: #fff0f5; border-color: #ffc0cb; color: #d63384; }
                .member-btn.active { background: #d63384; border-color: #d63384; color: #fff; }
                
                #product-list { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 15px; max-width: 800px; margin: 0 auto; }
                .card { background: white; border-radius: 8px; overflow: hidden; border: 1px solid #dbdbdb; display: flex; flex-direction: column; position: relative; }
                .image-wrapper { width: 100%; aspect-ratio: 1 / 1; position: relative; overflow: hidden; background: #eee; cursor: pointer; }
                .card-image { width: 100%; height: 100%; object-fit: cover; transition: opacity 0.3s; }
                .item-image-layer { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: contain; background: white; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
                .show-item .item-image-layer { opacity: 1; }
                .info-badge { position: absolute; top: 5px; left: 5px; background: rgba(0,0,0,0.6); color: white; font-size: 10px; padding: 2px 6px; border-radius: 4px; }
                .toggle-hint { position: absolute; bottom: 5px; right: 5px; background: rgba(255,255,255,0.8); color: #333; font-size: 9px; padding: 2px 6px; border-radius: 10px; pointer-events: none; }
                
                .card-content { padding: 10px; flex-grow: 1; display: flex; flex-direction: column; justify-content: space-between; }
                .group-name { font-size: 10px; color: #999; margin-bottom: 2px; font-weight: 700; text-transform: uppercase; }
                .card-title { font-size: 13px; margin: 0 0 5px 0; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
                .brand-name { font-size: 11px; color: #555; margin-bottom: 8px; font-weight: 500; }
                
                .sns-link { display: inline-block; font-size: 10px; color: #0095f6; text-decoration: none; margin-bottom: 8px; font-weight: 500; cursor: pointer;}
                .sns-link:hover { text-decoration: underline; }

                .btn-group { display: flex; flex-direction: column; gap: 6px; margin-top: auto; }
                .btn { display: block; text-align: center; text-decoration: none; font-size: 11px; font-weight: bold; padding: 8px 0; border-radius: 4px; transition: opacity 0.2s; cursor: pointer; }
                .btn:hover { opacity: 0.8; }
                .btn-cheap { background-color: #ff3366; color: white; }
                .btn-official { background-color: white; color: #333; border: 1px solid #dbdbdb; }
                .loading { grid-column: 1 / -1; text-align: center; padding: 40px; color: #999; font-size: 12px; }
                .error-msg { grid-column: 1 / -1; text-align: center; padding: 20px; color: #ff3366; font-size: 12px; }
                
                footer { font-size: 10px; color: #999; text-align: center; padding: 30px 15px; line-height: 1.6; background-color: #fafafa; border-top: 1px solid #eee; margin-top: 20px;}

                @media (min-width: 768px) { #product-list { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; } .btn-group { flex-direction: row; } .btn { flex: 1; } }
            `}</style>
        </>
    );
}

// ▼▼ サーバーサイドでデータを取得する（これがNext.jsのキモ！） ▼▼
export const getStaticProps = async () => {
  try {
    const data = await client.get({ endpoint: 'items', queries: { limit: 100 } });
    return {
      props: {
        initialItems: data.contents, // 取得したデータをHomeコンポーネントに渡す
      },
      revalidate: 60, // 60秒ごとにデータを更新する（ISR）
    };
  } catch (err) {
    console.error(err);
    return {
      props: {
        initialItems: [],
      },
    };
  }
};