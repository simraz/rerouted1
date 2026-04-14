/* script.js 
   Author:
   Date:
*/


$(document).ready(function(){ // begin document.ready block

	//jquery code here


	// FIRST ARROW

	$(".arrow1").click(function(){
		console.log("click yo!");

		$(".headline").animate({
			left: "-100%"
		},2000);

		$(".firsttext").animate({
			right: "10%"
		},2000);

		$(".outergraph").animate({
			right: "-10%"
		},2000);


		$(".airplane").animate({
			width: "25%"
		},2000);

		$(this).fadeOut(2000);

		$(".arrow2").fadeIn(4000);
		$(".backarrow2").fadeIn(4000);

		$(".airplane").toggleClass("flygraph");

		$(".airplane").delay(7500).fadeOut();

	});

		// $(".outerpie").fadeIn(6000);





	// SECOND ARROW

	$(".arrow2").click(function(){
				// console.log("arrowclick2");

				// $(".piechart").fadeOut(2000);
				$(".firsttext").animate({
					right: "150%"
				},2000);

				$(".secondtext").animate({
					right: "15%"
				},2000);

				$(".outerpie").fadeIn(6000);

				$(this).fadeOut(2000);

				$(".arrow3").fadeIn(4000);

				$(".outergraph").fadeOut(2000);

				$(".backarrow2").fadeOut(2000);
				$(".backarrow3").fadeIn(4000);



			});

		$(".backarrow2").click(function(){
			$(".headline").animate({
				left: "0%"
				},2000);

			$(".firsttext").animate({
				right: '-110%'
			},2000);

			$(".outergraph").animate({
				right: "-100%"
			},2000);

			$(".airplane").animate({
				width: "90%",
				left: "4%",
   				bottom: "28%"
			},2000);

			$(".airplane").fadeIn(2000);

			$(".airplane").removeClass("flygraph");

			$(this).fadeOut(2000);
			$(".arrow2").fadeOut(2000);

			$(".arrow1").fadeIn(4000);



			});


	// PIE CHART

		// SMALL PIECE

			// MOUSE ENTER

			$(".smallpiece").mouseenter(function(){
				$(".involuntary").css({"color":"darkblue"});
				$(".involuntary").addClass("pulse");
				// $(".smallpiece").animate({
				// 	top: "28.6%"

				
				// });


			});

			$(".pctsmall").mouseenter(function(){
				$(".involuntary").css({"color":"darkblue"});
				$(".involuntary").addClass("pulse");
				// $(".smallpiece").animate({
				// 	top: "28.6%"
				// });



			});

			// MOUSE LEAVE

			$(".smallpiece").mouseleave(function(){
				$(".involuntary").css({"color":"black"});
				$(".involuntary").removeClass("pulse");
				// $(".smallpiece").animate({
				// 	top: "30.6%"
				// });


			});

			$(".pctsmall").mouseleave(function(){
				$(".involuntary").css({"color":"black"});
				$(".involuntary").removeClass("pulse");
				// $(".smallpiece").animate({
				// 	top: "30.6%"
				// });


			});



		// BIG PIECE


			// MOUSE ENTER

			$(".bigpiece").mouseenter(function(){
				$(".voluntary").css({"color":"darkblue"});
				$(".voluntary").addClass("pulse");


			});

			$(".pctbig").mouseenter(function(){
				$(".voluntary").css({"color":"darkblue"});
				$(".voluntary").addClass("pulse");


			});

			// MOUSE LEAVE

			$(".bigpiece").mouseleave(function(){
				$(".voluntary").css({"color":"black"});
				$(".voluntary").removeClass("pulse");


			});

			$(".pctbig").mouseleave(function(){
				$(".voluntary").css({"color":"black"});
				$(".voluntary").removeClass("pulse");


			});


			// THIRD ARROW 


			$(".arrow3").click(function(){
				// console.log("arrowclick2");

				// $(".piechart").fadeOut(2000);
				$(".secondtext").animate({
					right: "150%"
				},2000);

				$(".thirdtext").animate({
					right: "25%"
				},2000);

				$(".airplane").animate({
					left: "0%",
					bottom: "-150px"
				},2000);

				$(".outerpie").fadeOut(1000);

				$(this).fadeOut(2000);


				$(".arrow4").fadeIn(2000);
				$(".backarrow4").fadeIn(2000);

				$(".backarrow3").fadeOut(2000);

				$("html").css({"overflow":"scroll"});

				// $(".airplane").animate({
				// 	left: "-20%",
				// 	bottom: "-100px"
				// },2000);

				// $(this).fadeOut(2000);

				// $(".arrow3").fadeIn(4000);



			});

			$(".backarrow3").click(function(){
				$(".firsttext").animate({
					right: "10%"
				},2000);

				$(".secondtext").animate({
					right: "-100%"
				},2000);

				$(".outergraph").fadeIn(2000);

				$(".airplane").animate({
					width: "25%"
				},2000);

				$(this).fadeOut(2000);
				$(".arrow3").fadeOut(2000);

				$(".arrow2").fadeIn(4000);
				$(".backarrow2").fadeIn(4000);

				$(".secondtext").animate({
					right: "-100%"
				},2000);

				$(".outerpie").fadeOut(2000);
			});

			$(".backarrow4").click(function(){
				$(".secondtext").animate({
					right: "10%"
				},2000);

				$(".thirdtext").animate({
					right: "-100%"
				},2000);

				$(".outerpie").fadeIn(2000);

				$(this).fadeOut(2000);
				$(".arrow4").fadeOut(2000);

				$(".arrow3").fadeIn(4000);
				$(".backarrow3").fadeIn(4000);
			});




			// waypoints

			//first graph change

			$(".section2").waypoint(function(dir){
				// console.log("wayyy");

			 	if (dir=="down") {
			 		$('.section2 .graph0').fadeOut();
			 		$('.section2 .graph1').fadeIn();
			 		$('.section2 .graph1').css({
			 			'position':'fixed'
			 		});
			 		
			 	
			 	} else if (dir == "up") {
			 		$('.section2 .graph0').fadeIn();
			 		$('.section2 .graph1').fadeOut();
			 		$('.section2 .graph1').css({
			 			'position':'absolute'
			 		});
			  		
				 }

		

			});


			//second graph change

			$(".section3").waypoint(function(dir){
				// console.log("wayyy");
				if (dir=="down") {
			 		$('.section2 .graph1').fadeOut();
			 		$('.section3 .graph2').fadeIn();
			 		
			 	
			 	} else if (dir == "up") {
			 		$('.section2 .graph1').fadeIn();
			 		$('.section3 .graph2').fadeOut();
			  		
				 }
			 	
		

			});

			//third graph change

			$(".section4").waypoint(function(dir){
				// console.log("wayyy");
				if (dir=="down") {
			 		$('.section3 .graph2').fadeOut();
			 		$('.section4 .graph3').fadeIn();
			 		
			 	
			 	} else if (dir == "up") {
			 		$('.section3 .graph2').fadeIn();
			 		$('.section4 .graph3').fadeOut();
			  		
				 }

			});

			//fourth graph change

			$(".section5").waypoint(function(dir){
				// console.log("wayyy");
				if (dir=="down") {
			 		$('.section4 .graph3').fadeOut();
			 		$('.section5 .graph4').fadeIn();
			 		
			 	
			 	} else if (dir == "up") {
			 		$('.section4 .graph3').fadeIn();
			 		$('.section5 .graph4').fadeOut();
			  		
				 }

		

			});

			//fifth graph change

			$(".section6").waypoint(function(dir){
				// console.log("wayyy");

			 	if (dir=="down") {
			 		$('.section5 .graph4').fadeOut();
			 		$('.section6 .graph5').fadeIn();
			 		
			 	
			 	} else if (dir == "up") {
			 		$('.section5 .graph4').fadeIn();
			 		$('.section6 .graph5').fadeOut();
			  		
				 }

		

			});

			//unfixgraph

			$(".eighthtext").waypoint(function(dir){

				if (dir=="down") {
					console.log('upppp');
					$('.section6 .graph5').css({
						'position':'absolute',
						'top': '183px'
					});
				} else if (dir == "up") {
					console.log('doowwwwnnn');
					$('section6 .graph5').css({
						'position':'fixed'
					});
				} 
			});




			//GRAPH 1

			$(".chart1").jqChart({
                // title: { text: 'Overall rate of deplaned passengers' },
                border: { strokeStyle: 'rgba(135,206,235,0)' },
                legend: { location: 'bottom' },
                animation: { delayTime: 4,duration: 8 },
                shadows: {
                    enabled: true
                },
                axes: [
                    {
                        type: 'category',
                        location: 'bottom',
                        categories: ['2016 Q1', '2016 Q2', '2016 Q3', '2016 Q4', '2017 Q1', '2017 Q2', '2017 Q3', '2017 Q4', '2018 Q1', '2018 Q2', '2018 Q3']
                    }
                ],
                series: [
                    {
                        type: 'stackedSpline',
                        title: 'Source: U.S. Department of Transportation',
                        data: [63.1, 64.8, 65.5, 67.6, 63.8, 53.8, 39.6, 50.6, 52, 32.4, 45.5],
                        // labels: {
                        //     font: '12px sans-serif'
                        // }
                    },
                    // {
                    //     type: 'stackedSpline',
                    //     title: 'Stacked 2',
                    //     data: [56, 30, 62, 65, 40, 36, 70],
                    //     labels: {
                    //         font: '12px sans-serif'
                    //     }
                    // },
                    // {
                    //     type: 'stackedSpline',
                    //     title: 'Stacked 3',
                    //     data: [33, 42, 54, 23, 54, 47, 61],
                    //     labels: {
                    //         font: '12px sans-serif'
                    //     }
                    // }
                ]
            });

			// FOURTH ARROW

			// $(".arrow4").click(function(){
			// 	// console.log("arrowclick2");

			// 	// $(".piechart").fadeOut(2000);
			// 	$(".secondtext").animate({
			// 		right: "150%"
			// 	},2000);

			// 	$(".thirdtext").animate({
			// 		right: "8%"
			// 	},2000);



			// });



			





}); //end document.ready block
