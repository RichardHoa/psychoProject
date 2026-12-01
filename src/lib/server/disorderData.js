// Disorders guide content, grouped as in DSM-5-TR. Wording comes from the content team; the
// suggested interventions and sources they plan to add are not written yet.

/**
 * @typedef {Object} DisorderGroup
 * @property {string} id
 * @property {string} title
 * @property {string} englishName
 * @property {string[]} paragraphs
 * @property {string[]} examples
 */

/** @type {DisorderGroup[]} */
export const DISORDER_GROUPS = [
	{
		id: 'roi-loan-phat-trien-than-kinh',
		title: 'Rối loạn phát triển thần kinh',
		englishName: 'Neurodevelopmental Disorders',
		paragraphs: [
			'Đây là nhóm rối loạn thường xuất hiện sớm, trước khi trẻ bắt đầu đi học, do những sự khác biệt về não bộ dẫn đến những khó khăn trong giao tiếp, tương tác xã hội, học tập, nghề nghiệp, v.v.',
			'Một số người có rối loạn phát triển thần kinh sẽ tìm cách thích nghi với những khó khăn của mình, khiến cho những triệu chứng của rối loạn không biểu hiện rõ ràng. Điều này không đồng nghĩa với việc họ không gặp khó khăn và không cần sự trợ giúp - việc nhận được chẩn đoán cho dù muộn cũng có thể giúp họ tiếp cận những nguồn hỗ trợ hữu ích để giúp giảm thiểu những trở ngại mà những rối loạn này gây ra.'
		],
		examples: [
			'rối loạn phổ tự kỉ (Autism Spectrum Disorder - ASD)',
			'rối loạn tăng động/giảm chú ý (Attention-Deficit/Hyperactivity Disorder - ADHD)',
			'rối loạn phát triển trí tuệ (Intellectual Developmental Disorder/Intellectual Disability)'
		]
	},
	{
		id: 'roi-loan-loan-than',
		title: 'Rối loạn phổ tâm thần phân liệt và các rối loạn loạn thần khác',
		englishName: 'Schizophrenia Spectrum and Other Psychotic Disorders',
		paragraphs: [
			'Đây là nhóm rối loạn đặc trưng bởi các triệu chứng loạn thần, khiến cho người bệnh bị ảnh hưởng về nhận thức và hành vi như hoang tưởng, ảo giác, suy giảm về trí nhớ và khả năng đưa ra quyết định, cử động cơ thể bất thường, cùn mòn cảm xúc, v.v.'
		],
		examples: [
			'Tâm thần phân liệt (schizophrenia)',
			'rối loạn loạn thần ngắn (Brief Psychotic Disorder)'
		]
	},
	{
		id: 'roi-loan-khi-sac',
		title: 'Rối loạn khí sắc',
		englishName: 'Mood Disorders',
		paragraphs: [
			'Những rối loạn này có đặc điểm chung là ảnh hưởng đến tâm trạng và cảm xúc trong thời gian kéo dài (từ 2 tuần trở lên) và gây cản trở đáng kể đến sức khoẻ và cuộc sống của người bệnh.'
		],
		examples: [
			'rối loạn trầm cảm (Major Depressive Disorder - MDD)',
			'rối loạn lưỡng cực I (bipolar I disorder)'
		]
	},
	{
		id: 'roi-loan-lo-au',
		title: 'Rối loạn lo âu',
		englishName: 'Anxiety Disorders',
		paragraphs: [
			'Sợ hãi là cảm xúc trước một mối đe dọa sắp xảy ra (có thể mối đe doạ thực tế hay chỉ là theo cảm nhận của cá nhân), còn lo âu là sự bất an về một mối đe dọa trong tương lai.',
			'Các rối loạn lo âu khác với nỗi sợ hoặc sự lo âu bình thường vì chúng thường lớn hơn và dai dẳng hơn, có thể là lo âu về mọi mặt hay về những điều cụ thể như tương tác xã hội, độ cao, động vật, v.v., tạo cảm giác bất an kéo dài và gây ảnh hưởng đến cuộc sống.'
		],
		examples: [
			'rối loạn lo âu lan toả (Generalized Anxiety Disorder)',
			'rối loạn lo âu xã hội (Social Anxiety Disorder)',
			'ám sợ (phobia)'
		]
	},
	{
		id: 'roi-loan-am-anh-cuong-che',
		title: 'Rối loạn ám ảnh-cưỡng chế và các rối loạn liên quan',
		englishName: 'Obsessive-Compulsive and Related Disorders',
		paragraphs: [
			'Nhóm rối loạn này đặc trưng bởi những ý nghĩ ám ảnh (Obsession) khiến cho người bệnh cảm thấy lo lắng, bất an, dẫn đến việc thực hiện những hành vi cưỡng chế (Compulsion) để làm giảm ảnh hưởng của những cảm xúc và suy nghĩ ám ảnh.',
			'Ý nghĩ ám ảnh (Obsession): là những suy nghĩ và thôi thúc lặp đi lặp lại trong thời gian dài (ít nhất 1 tiếng/ngày), tạo cảm giác lo âu và gây ảnh hưởng đáng kể đến hoạt động thường ngày.',
			'Hành vi cưỡng chế (Compulsion): là những hành vi mà người bệnh thực hiện dù có thể không muốn, nhằm giảm thiểu cảm giác bất an do những ý nghĩ ám ảnh gây ra.'
		],
		examples: [
			'Rối loạn ám ảnh-cưỡng chế (Obsessive-Compulsive Disorder)',
			'ám ảnh dị hình (body dysmorphic disorder)',
			'rối loạn tích trữ (hoarding disorder)'
		]
	}
];
