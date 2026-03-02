 /*(async function getApi() {  
    var element = await fetch('https://dummyjson.com/products');
    var test = await element.json();
    var data = test.products;
    var myText = "";

    for (var i = 0; i < data.length; i++) {
        var box = `
            <div class="col-md-4 test mb-4 text-center">
                <img src="${data[i].images[0]}" class="img-fluid" style="height:200px; object-fit:contain;"> 
                <h2>${data[i].title}</h2>
                <h5>${data[i].category}</h5>
                <h5>${data[i].price}$</h5>
            </div>`;
        myText = myText + box;
    }

      document.querySelector('.test').innerHTML = myText;
})(); 
*/


/*
(function getApi() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            var element = this.responseText;
            var test = JSON.parse(element);
            var data = test.response;
            var myText = "";
            for (var i = 0; i < data.length; i++) {
        var box = `
            <div class="col-md-4 test mb-4 text-center">
                <img src="${data[i].url}" class="img-fluid" style="height:200px; object-fit:contain;"> 
                <h2>${data[i].title}</h2>
                <h5>${data[i].id}</h5>
                
            </div>`;
        myText = myText + box;
    }
            document.querySelector('.test').innerHTML = myText;
        }
    };
xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true);
xhttp.send();
 })();

   */ 



(fetch('https://jsonplaceholder.typicode.com/photos')
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {

    var myText = "";

    for (var i = 0; i < data.length; i++) {

      var box = `
        <div class="col-md-4 mb-4 text-center">
          <img src="${data[i].url}" 
               class="img-fluid"
               style="height:200px; object-fit:contain;">
          <h2>${data[i].title}</h2>
          <h5>${data[i].id}</h5>
        </div>
      `;

      myText += box;
    }

    document.querySelector('.test').innerHTML = myText;

  }))();
  
  


