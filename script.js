$(document).ready(function(){
    let loveWords = ["love","loved","loving","heart","hearts","sweet","sweetness","kiss","kisses","hug","embrace","care","caring","miss","missing","cherish","devotion","darling","dear","beloved","romance","romantic","passion","forever","always","promise","faithful","loyal","trust","warmth","gentle","kind","kindness","beautiful","handsome","together","us","ours","mine","soul","soulmate","connection","bond","intimate","feelings","emotion","happy","happiness","smile","smiles","joy","joyful","content","peace","peaceful","safe","comfort","comforting","support","supportive","dream","dreams","future","hope","hopes","home","family","marry","wedding","vows","commitment"];
    let hateWords = ["hate","hated","hateful","anger","angry","rage","furious","mad","resent","resentment","jealous","envy","envious","bitter","bitterness","spite","spiteful","annoy","annoyed","annoying","irritate","irritated","irritation","disgust","disgusted","disgusting","loath","loathe","despise","despised","hostile","hostility","cruel","cruelty","mean","selfish","selfishness","greed","greedy","violent","violence","abuse","abusive","fight","fighting","conflict","enemy","enemies","revenge","vengeful","curse","cursed","blame","hatred","toxic","cold","heartless","betray","betrayal","lie","lies","liar","lying","cheat","cheated","cheating","scream","shout","yell","destroy","damage","ruin","painful"];
    let sadWords = ["sad","sadness","sorrow","cry","cried","crying","tears","tearful","lonely","loneliness","alone","empty","emptiness","hurt","hurting","pain","painful","broken","break","heartbreak","grief","grieving","loss","lost","missed","missing","regret","regretful","sorry","apology","apologize","ache","aching","wound","wounded","fear","afraid","hopeless","helpless","weak","tired","exhausted","dark","darkness","gloom","gloomy","silent","silence","cold","numb","numbness","despair","depressed","depression","mourn","mourning","funeral","goodbye","farewell","end","ended","abandoned","ignored","rejected","forgotten","forgot","unloved","unwanted","shattered","fragile","heavy","burden"];

   
    $('#analyzeBtn').click(function(){
        var text = $("#userText").val().toLowerCase();
        var words = text.split(" ")
        var loveCount = 0;
        var hateCount = 0;
        var sadCount = 0;

        var loveResult = [];
        var hateResult = [];
        var sadResult = [];

        for(i=0; i < words.length; i++){
            console.log(words[i]);
            var word = words[i];

            if(loveWords.includes(word)){
                loveCount++
                loveResult.push(word);
            }
            if(hateWords.includes(word)){
                hateCount++
                hateResult.push(word);
            }
            if(sadWords.includes(word)){
                sadCount++
                sadResult.push(word);
            }
        }

        if(loveCount > hateCount && loveCount > sadCount){
            $("#sentimentResult").text("Love Emotion Detected")
        }else if(hateCount > loveCount && hateCount > sadCount){
            $("#sentimentResult").text("Hate Emotion Detected")
        }else if(sadCount > loveCount && sadCount > hateCount){
            $("#sentimentResult").text("Sad Emotion Detected")
        }else{
            $("#sentimentResult").text("Neutral Emotion Detected")
        }
        $("#loveCount").text(loveCount);
        $("#hateCount").text(hateCount);
        $("#sadCount").text(sadCount);

        $("#loveList").text(loveResult.join(", "));
        $("#hateList").text(hateResult.join(", "));
        $("#sadList").text(sadResult.join(", "));
    
    });

});