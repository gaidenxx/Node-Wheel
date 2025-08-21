var express = require('express');
var app =  express();
var server = require('http').createServer(app);
var porta = process.env.PORT || 3000;
var jsonfile = require("jsonfile");
var bodyParser = require('body-parser');
var http = require('http');
var fs = require("fs");

app.use( bodyParser.json() );       // to support JSON-encoded bodies
app.use(bodyParser.urlencoded({     // to support URL-encoded bodies
	extended: true
}));

var jsonCadastro = {
	user: []
};

app.use(express.static(__dirname + '/public'));


// wheel
var statusUserError = false;
// variavel de parametros identificadores da loja atual do iframe
var storeSettings = {
	name: "",
};

app.post('/cadastro', function (req, res) {
	var response = req.body;
	console.log(response);
	fs.readFile('public/data/data.json', 'utf8', function readFileCallback(err, data){
		if (err){
			console.log(err);
		} else {
			jsonCadastro = JSON.parse(data);
			(jsonCadastro.user).forEach(function(element) {
				if(element.user == response.user){
					console.log('Usuário já existente');
					statusUserError = true;
				}
			}, this);
			if(!statusUserError){
				jsonCadastro.user.push({user: response.user, desconto: response.desconto}); //add
				var json = JSON.stringify(jsonCadastro); //convert it back to json
				fs.writeFile('public/data/data.json', json, 'utf8'); // write it back 
			}
		}
	});
});

function serializeObject(obj) { // serialize json object to params in href
	var str = "?";
	for(var i = 0; i < Object.keys(obj).length; i++) {
		key = Object.keys(obj)[i];
		if (i === Object.keys(obj).length - 1)
			str += encodeURIComponent(key) + "=" + encodeURIComponent(obj[key]);
		else
			str += encodeURIComponent(key) + "=" +  encodeURIComponent(obj[key]) + "&";
	}
	return str;
}

/* ROTAS DE ACESSO */
app.get('/wheel', function(req, res){
	var id = req.query.id;
	storeSettings.name = id;
	console.log('id: ' + id);
	res.sendFile(__dirname + '/public/wheel.html');
});

app.get('/wheel/params', function(req, res){
	res.send(storeSettings);
});

app.get('/user', function(req, res){
	res.sendFile(__dirname + '/public/user.html');
});

app.listen(porta, function(){
	console.log("server on in: " + porta);
});