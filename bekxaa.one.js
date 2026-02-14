var text = prompt("so'z kiriting iltimos🫡").trim();

    if (text) {

        text = text.trim(); 

        var searchLetter = prompt("Qays harf 🤔 nechtaligni bilmoqchsz 🫡").trim();


        if (searchLetter) {
        searchLetter = searchLetter.toLowerCase();
              
        var count = 0;
     
        for (let i = 0; i < text.length; i++) {
            if (text.charAt(i).toLowerCase() === searchLetter) {
                count++;
            }

        }

        alert(`  ${searchLetter} harfi ${count} ta👌😁`); 
        }
        

    else {
    alert("siz qaysi xarf nechtaligini🤔 kiritmadingiz");
    }
}console.log(` ${text} suzida  ${searchLetter} harfi ${count} marta qatnashdi`);
        

