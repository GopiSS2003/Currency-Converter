let comp={
            INR:{USD:0.012 ,INR:1},
            USD:{INR:85.33 ,USD:1}
        }
        function print(){
            let a=parseFloat(document.getElementById("amt").value)
            let b=document.getElementById("from").value
            let c=document.getElementById("to").value
            let d=document.getElementById("result")
            let e=a*comp[b][c]
            d.innerHTML="converted currancy is:$"+e.toFixed(2)
        }