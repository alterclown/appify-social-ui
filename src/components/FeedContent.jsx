// import React, { useState, useEffect } from 'react';
// import CommentActions from "../actions/CommentActions"; 
// import PostActions from "../actions/PostActions";       

// // Safe placeholder image paths to guarantee styling metrics stay fully intact
// const DEFAULT_AVATAR = "/assets/images/txt_img.png";
// const DUMMY_POST_IMAGE = "/assets/images/timeline_img.png";

// export default function FeedContent() {
//   const [posts, setPosts] = useState([]);
//   const [postText, setPostText] = useState('');
//   const [commentInputs, setCommentInputs] = useState({}); 
//   const [replyInputs, setReplyInputs] = useState({}); // Tracking separate lines for unique active reply strings
//   const [activeReplyBoxId, setActiveReplyBoxId] = useState(null); // Which comment text input field is currently expanded
//   const [activeComments, setActiveComments] = useState({}); 
//   const [isLoading, setIsLoading] = useState(true);

//   // New features state
//   const [privacy, setPrivacy] = useState('public');
//   const [showImageInput, setShowImageInput] = useState(false);
//   const [postImage, setPostImage] = useState('');
//   const [showEngagementModal, setShowEngagementModal] = useState(false);
//   const [engagementUsers, setEngagementUsers] = useState([]);
//   const [engagementTitle, setEngagementTitle] = useState('Liked by');

//   // Pagination states
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [isFetchingMore, setIsFetchingMore] = useState(false);

//   useEffect(() => {
//     fetchMainFeed(1, true);
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       // Trigger when scrolling within 200px of the bottom
//       if (
//         window.innerHeight + document.documentElement.scrollTop >= 
//         document.documentElement.offsetHeight - 200
//       ) {
//         if (!isLoading && !isFetchingMore && hasMore) {
//           setPage(prevPage => {
//             const nextPage = prevPage + 1;
//             fetchMainFeed(nextPage, false);
//             return nextPage;
//           });
//         }
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, [isLoading, isFetchingMore, hasMore]);

//   const fetchMainFeed = async (pageNumber = 1, isInitial = false) => {
//     try {
//       if (isInitial) {
//         setIsLoading(true);
//       } else {
//         setIsFetchingMore(true);
//       }
      
//       const response = await PostActions.getMainFeed({ page: pageNumber, size: 10 });
//       const fetchedPosts = response.data?.data || response.data || [];
      
//       if (Array.isArray(fetchedPosts)) {
//         if (isInitial) {
//           setPosts(fetchedPosts);
//         } else {
//           setPosts(prev => {
//             const prevIds = new Set(prev.map(p => p.id));
//             const newPostsFiltered = fetchedPosts.filter(p => !prevIds.has(p.id));
//             return [...prev, ...newPostsFiltered];
//           });
//         }
        
//         if (fetchedPosts.length < 10) {
//           setHasMore(false);
//         } else {
//           setHasMore(true);
//         }
//       }
//     } catch (error) {
//       console.error("Error fetching main feed:", error);
//       if (isInitial) setPosts([]);
//     } finally {
//       setIsLoading(false);
//       setIsFetchingMore(false);
//     }
//   };

//   const handleCreatePost = async (e) => {
//     if (e) e.preventDefault();
//     if (!postText.trim()) return;

//     try {
//       const payload = { 
//         text_content: postText.trim(), 
//         privacy: privacy,
//         image_url: postImage.trim() || null
//       }; 
//       const response = await PostActions.createPost(payload);
//       const newPost = response.data?.data || response.data;
//       if (newPost) {
//         setPosts([newPost, ...posts]);
//         setPostText('');
//         setPostImage('');
//         setShowImageInput(false);
//         setPrivacy('public');
//       }
//     } catch (error) {
//       console.error("Error creating post:", error);
//     }
//   };

//   const handleToggleLikeOnPost = async (postId) => {
//     try {
//       const response = await PostActions.toggleLikeOnPost(postId);
//       const updatedPostData = response.data?.data || response.data;
      
//       setPosts(posts.map(p => {
//         if (p.id === postId) {
//           if (updatedPostData && typeof updatedPostData === 'object' && updatedPostData.id) {
//             return { ...p, ...updatedPostData };
//           }
//           return {
//             ...p,
//             is_liked_by_me: !p.is_liked_by_me,
//             likes_count: p.is_liked_by_me ? p.likes_count - 1 : p.likes_count + 1
//           };
//         }
//         return p;
//       }));
//     } catch (error) {
//       console.error("Error toggling like on post:", error);
//     }
//   };

//   const openEngagementModal = (users, title) => {
//     setEngagementUsers(users);
//     setEngagementTitle(title);
//     setShowEngagementModal(true);
//   };

//   const handleGetPostEngagement = async (postId) => {
//     try {
//       const response = await PostActions.getPostEngagement(postId);
//       const likers = response.data?.data?.liked_by || response.data?.liked_by || [];
//       openEngagementModal(likers, "Liked by");
//     } catch (error) {
//       console.error("Error fetching post engagement:", error);
//     }
//   };

//   const handleLoadComments = async (postId) => {
//     try {
//       const response = await CommentActions.getCommentsForPost(postId);
//       const commentsList = response.data?.data || response.data || [];
//       setActiveComments(prev => ({ ...prev, [postId]: commentsList }));
//     } catch (error) {
//       console.error("Error fetching comments:", error);
//     }
//   };

//   const handleAddComment = async (postId, parentCommentId = null) => {
//     // If it has a parent ID, look up text inside the reply target object state, otherwise base input field state
//     const text = parentCommentId ? replyInputs[parentCommentId] : commentInputs[postId];
//     if (!text || !text.trim()) return;

//     try {
//       const payload = { 
//         text_content: text.trim(),
//         parent_comment_id: parentCommentId 
//       };
      
//       await CommentActions.addCommentToPost(postId, payload);
      
//       // Clear inputs and reload the full updated comment structure
//       if (parentCommentId) {
//         setReplyInputs(prev => ({ ...prev, [parentCommentId]: '' }));
//         setActiveReplyBoxId(null);
//       } else {
//         setCommentInputs(prev => ({ ...prev, [postId]: '' }));
//       }
      
//       await handleLoadComments(postId);
      
//       if (!parentCommentId) {
//         setPosts(posts.map(p => p.id === postId ? { ...p, comments_count: p.comments_count + 1 } : p));
//       }
//     } catch (error) {
//       console.error("Error submitting response:", error);
//     }
//   };

//   const handleToggleLikeOnComment = async (postId, commentId) => {
//     try {
//       await CommentActions.toggleLikeOnComment(commentId);
//       // Reload dynamic tree values directly to keep like counters balanced instantly
//       await handleLoadComments(postId);
//     } catch (error) {
//       console.error("Error toggling like on comment:", error);
//     }
//   };

//   const handleGetCommentEngagement = async (commentId) => {
//     try {
//       const response = await CommentActions.getCommentEngagement(commentId);
//       const likers = response.data?.data?.liked_by || response.data?.liked_by || [];
//       openEngagementModal(likers, "Liked by");
//     } catch (error) {
//       console.error("Error getting comment engagement:", error);
//     }
//   };

//   return (
//     <>
//       {/* Layout Middle */}
//       <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
//         <div className="_layout_middle_wrap">
//           <div className="_layout_middle_inner">
            
//             {/* Desktop Stories Area */}
//             <div className="_feed_inner_ppl_card _mar_b16">
//               <div className="_feed_inner_story_arrow">
//                 <button type="button" className="_feed_inner_story_arrow_btn">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" fill="none" viewBox="0 0 9 8">
//                     <path fill="#fff" d="M8 4l.366-.341.318.341-.318.341L8 4zm-7 .5a.5.5 0 010-1v1zM5.566.659l2.8 3-.732.682-2.8-3L5.566.66zm2.8 3.682l-2.8 3-.732-.682 2.8-3 .732.682zM8 4.5H1v-1h7v1z" />
//                   </svg>
//                 </button>
//               </div>
//               <div className="row">
//                 <div className="col-xl-3 col-lg-3 col-md-4 col-sm-4 col">
//                   <div className="_feed_inner_profile_story _b_radious6 ">
//                     <div className="_feed_inner_profile_story_image">
//                       <img src="/assets/images/card_ppl1.png" alt="Image" className="_profile_story_img" />
//                       <div className="_feed_inner_story_txt">
//                         <div className="_feed_inner_story_btn">
//                           <button className="_feed_inner_story_btn_link">
//                             <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
//                               <path stroke="#fff" strokeLinecap="round" d="M.5 4.884h9M4.884 9.5v-9" />
//                             </svg>
//                           </button>
//                         </div>
//                         <p className="_feed_inner_story_para">Your Story</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 {/* Story List mapping */}
//                 {['card_ppl2.png', 'card_ppl3.png', 'card_ppl4.png'].map((img, idx) => (
//                   <div key={idx} className={`col-xl-3 col-lg-3 col-md-4 col-sm-4 ${idx === 1 ? '_custom_mobile_none' : idx === 2 ? '_custom_none' : 'col'}`}>
//                     <div className="_feed_inner_public_story _b_radious6">
//                       <div className="_feed_inner_public_story_image">
//                         <img src={`/assets/images/${img}`} alt="Image" className="_public_story_img" />
//                         <div className="_feed_inner_pulic_story_txt">
//                           <p className="_feed_inner_pulic_story_para">Ryan Roslansky</p>
//                         </div>
//                         <div className="_feed_inner_public_mini">
//                           <img src="/assets/images/mini_pic.png" alt="Image" className="_public_mini_img" />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Mobile Stories Area */}
//             <div className="_feed_inner_ppl_card_mobile _mar_b16">
//               <div className="_feed_inner_ppl_card_area">
//                 <ul className="_feed_inner_ppl_card_area_list">
//                   <li className="_feed_inner_ppl_card_area_item">
//                     <a href="#0" className="_feed_inner_ppl_card_area_link">
//                       <div className="_feed_inner_ppl_card_area_story">
//                         <img src="/assets/images/mobile_story_img.png" alt="Image" className="_card_story_img" />
//                         <div className="_feed_inner_ppl_btn">
//                           <button className="_feed_inner_ppl_btn_link" type="button">
//                             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 12 12">
//                               <path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M6 2.5v7M2.5 6h7"/>
//                             </svg>	  
//                           </button>
//                         </div>
//                       </div>
//                       <p className="_feed_inner_ppl_card_area_link_txt">Your Story</p>
//                     </a>
//                   </li>
//                   {[1, 2, 1, 2, 1, 2].map((num, i) => (
//                     <li key={i} className="_feed_inner_ppl_card_area_item">
//                       <a href="#0" className="_feed_inner_ppl_card_area_link">
//                         <div className={num === 1 ? "_feed_inner_ppl_card_area_story_active" : "_feed_inner_ppl_card_area_story_inactive"}>
//                           <img src={`/assets/images/mobile_story_img${num}.png`} alt="Image" className="_card_story_img1" />
//                         </div>
//                         <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>

//             {/* Create Post Text Box Area */}
//             <div className="_feed_inner_text_area _b_radious6 _padd_b24 _padd_t24 _padd_r24 _padd_l24 _mar_b16">
//               <div className="_feed_inner_text_area_box" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//                 <div style={{ display: 'flex', width: '100%', alignItems: 'flex-start' }}>
//                   <div className="_feed_inner_text_area_box_image" style={{ marginRight: '12px' }}>
//                     <img src="/assets/images/txt_img.png" onError={(e) => e.target.src = DEFAULT_AVATAR} alt="User" className="_txt_img" />
//                   </div>
//                   <div className="form-floating _feed_inner_text_area_box_form" style={{ flexGrow: 1 }}>
//                     <textarea 
//                       className="form-control _textarea" 
//                       placeholder="Write something ..." 
//                       id="floatingTextarea"
//                       value={postText}
//                       onChange={(e) => setPostText(e.target.value)}
//                       style={{ minHeight: '60px' }}
//                     ></textarea>
//                     {!postText && (
//                       <label className="_feed_textarea_label" htmlFor="floatingTextarea">Write something ...
//                         <svg xmlns="http://www.w3.org/2000/svg" width="23" height="24" fill="none" viewBox="0 0 23 24">
//                           <path fill="#666" d="M19.504 19.209c.332 0 .601.289.601.646 0 .326-.226.596-.52.64l-.081.005h-6.276c-.332 0-.602-.289-.602-.645 0-.327.227-.597.52-.64l.082-.006h6.276zM13.4 4.417c1.139-1.223 2.986-1.223 4.125 0l1.182 1.268c1.14 1.223 1.14 3.205 0 4.427L9.82 19.649a2.619 2.619 0 01-1.916.85h-3.64c-.337 0-.61-.298-.6-.66l.09-3.941a3.019 3.019 0 01.794-1.982l8.852-9.5zm-.688 2.562l-7.313 7.85a1.68 1.68 0 00-.441 1.101l-.077 3.278h3.023c.356 0 .698-.133.968-.376l.098-.096 7.35-7.887-3.608-3.87zm3.962-1.65a1.633 1.633 0 00-2.423 0l-.688.737 3.606 3.87.688-.737c.631-.678.666-1.755.105-2.477l-.105-.124-1.183-1.268z" />
//                         </svg>
//                       </label>
//                     )}
//                   </div>
//                 </div>
//                 {showImageInput && (
//                   <div className="w-100 mt-2" style={{ paddingLeft: '52px' }}>
//                     <input 
//                       type="text" 
//                       className="form-control" 
//                       placeholder="Paste Image URL here (e.g., https://example.com/image.jpg)" 
//                       value={postImage}
//                       onChange={(e) => setPostImage(e.target.value)}
//                       style={{ borderRadius: '6px', fontSize: '13px', border: '1px solid #E4E6EB', padding: '6px 12px' }}
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* Create Post Action Buttons (Photo, Video, Event, Article, Post) */}
//               <div className="_feed_inner_text_area_bottom">
//                 <div className="_feed_inner_text_area_item">
//                   <div className="_feed_inner_text_area_bottom_photo _feed_common">
//                     <button 
//                       type="button" 
//                       onClick={() => setShowImageInput(!showImageInput)} 
//                       className="_feed_inner_text_area_bottom_photo_link"
//                     > 
//                       <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">
//                         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
//                           <path fill="#666" d="M13.916 0c3.109 0 5.18 2.429 5.18 5.914v8.17c0 3.486-2.072 5.916-5.18 5.916H5.999C2.89 20 .827 17.572.827 14.085v-8.17C.827 2.43 2.897 0 6 0h7.917zm0 1.504H5.999c-2.321 0-3.799 1.735-3.799 4.41v8.17c0 2.68 1.472 4.412 3.799 4.412h7.917c2.328 0 3.807-1.734 3.807-4.411v-8.17c0-2.678-1.478-4.411-3.807-4.411zm.65 8.68l.12.125 1.9 2.147a.803.803 0 01-.016 1.063.642.642 0 01-.894.058l-.076-.074-1.9-2.148a.806.806 0 00-1.205-.028l-.074.087-2.04 2.717c-.722.963-2.02 1.066-2.86.26l-.111-.116-.814-.91a.562.562 0 00-.793-.07l-.075.073-1.4 1.617a.645.645 0 01-.97.029.805.805 0 01-.09-.977l.064-.086 1.4-1.617c.736-.852 1.95-.897 2.734-.137l.114.12.81.905a.587.587 0 00.861.033l.07-.078 2.04-2.718c.81-1.08 2.27-1.19 3.205-.275zM6.831 4.64c1.265 0 2.292 1.125 2.292 2.51 0 1.386-1.027 2.511-2.292 2.511S4.54 8.537 4.54 7.152c0-1.386 1.026-2.51 2.291-2.51zm0 1.504c-.507 0-.918.451-.918 1.007 0 .555.411 1.006.918 1.006.507 0 .919-.451.919-1.006 0-.556-.412-1.007-.919-1.007z"/>
//                         </svg>
//                       </span>
//                       Photo
//                     </button>
//                   </div>
//                   <div className="_feed_inner_text_area_bottom_video _feed_common">
//                     <button type="button" className="_feed_inner_text_area_bottom_photo_link"> 
//                       <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">   
//                         <svg xmlns="http://www.w3.org/2000/svg" width="22" height="24" fill="none" viewBox="0 0 22 24">
//                           <path fill="#666" d="M11.485 4.5c2.213 0 3.753 1.534 3.917 3.784l2.418-1.082c1.047-.468 2.188.327 2.271 1.533l.005.141v6.64c0 1.237-1.103 2.093-2.155 1.72l-.121-.047-2.418-1.083c-.164 2.25-1.708 3.785-3.917 3.785H5.76c-2.343 0-3.932-1.72-3.932-4.188V8.688c0-2.47 1.589-4.188 3.932-4.188h5.726zm0 1.5H5.76C4.169 6 3.197 7.05 3.197 8.688v7.015c0 1.636.972 2.688 2.562 2.688h5.726c1.586 0 2.562-1.054 2.562-2.688v-.686-6.329c0-1.636-.973-2.688-2.562-2.688zM18.4 8.57l-.062.02-2.921 1.306v4.596l2.921 1.307c.165.073.343-.036.38-.215l.008-.07V8.876c0-.195-.16-.334-.326-.305z"/>
//                         </svg>    
//                       </span>
//                       Video
//                     </button>
//                   </div>
//                   <div className="_feed_inner_text_area_bottom_event _feed_common">
//                     <button type="button" className="_feed_inner_text_area_bottom_photo_link"> 
//                       <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">  
//                         <svg xmlns="http://www.w3.org/2000/svg" width="22" height="24" fill="none" viewBox="0 0 22 24">
//                           <path fill="#666" d="M14.371 2c.32 0 .585.262.627.603l.005.095v.788c2.598.195 4.188 2.033 4.18 5v8.488c0 3.145-1.786 5.026-4.656 5.026H7.395C4.53 22 2.74 20.087 2.74 16.904V8.486c0-2.966 1.596-4.804 4.187-5v-.788c0-.386.283-.698.633-.698.32 0 .584.262.626.603l.006.095v.771h5.546v-.771c0-.386.284-.698.633-.698zm3.546 8.283H4.004l.001 6.621c0 2.325 1.137 3.616 3.183 3.697l.207.004h7.132c2.184 0 3.39-1.271 3.39-3.63v-6.692zm-3.202 5.853c.349 0 .632.312.632.698 0 .353-.238.645-.546.691l-.086.006c-.357 0-.64-.312-.64-.697 0-.354.237-.645.546-.692l.094-.006zm-3.742 0c.35 0 .632.312.632.698 0 .353-.238.645-.546.691l-.086.006c-.357 0-.64-.312-.64-.697 0-.354.238-.645.546-.692l.094-.006zm-3.75 0c.35 0 .633.312.633.698 0 .353-.238.645-.547.691l-.093.006c-.35 0-.633-.312-.633-.697 0-.354.238-.645.547-.692l.094-.006zm7.492-3.615c.349 0 .632.312.632.697 0 .354-.238.645-.546.692l-.086.006c-.357 0-.64-.312-.64-.698 0-.353.237-.645.546-.691l.094-.006zm-3.742 0c.35 0 .632.312.632.697 0 .354-.238.645-.546.692l-.086.006c-.357 0-.64-.312-.64-.698 0-.353.238-.645.546-.691l.094-.006zm-3.75 0c.35 0 .633.312.633.697 0 .354-.238.645-.547.692l-.093.006c-.35 0-.633-.312-.633-.698 0-.353.238-.645.547-.691l.094-.006zm6.515-7.657H8.192v.895c0 .385-.283.698-.633.698-.32 0-.584-.263-.626-.603l-.006-.095v-.874c-1.886.173-2.922 1.422-2.922 3.6v.402h13.912v-.403c.007-2.181-1.024-3.427-2.914-3.599v.874c0 .385-.283.698-.632.698-.32 0-.585-.263-.627-.603l-.005-.095v-.895z"/>
//                         </svg>  
//                       </span>
//                       Event
//                     </button>
//                   </div>
//                   <div className="_feed_inner_text_area_bottom_article _feed_common">
//                     <button type="button" className="_feed_inner_text_area_bottom_photo_link"> 
//                       <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img"> 
//                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" fill="none" viewBox="0 0 18 20">
//                           <path fill="#666" d="M12.49 0c2.92 0 4.665 1.92 4.693 5.132v9.659c0 3.257-1.75 5.209-4.693 5.209H5.434c-.377 0-.734-.032-1.07-.095l-.2-.041C2 19.371.74 17.555.74 14.791V5.209c0-.334.019-.654.055-.96C1.114 1.564 2.799 0 5.434 0h7.056zm-.008 1.457H5.434c-2.244 0-3.381 1.263-3.381 3.752v9.582c0 2.489 1.137 3.752 3.38 3.752h7.049c2.242 0 3.372-1.263 3.372-3.752V5.209c0-2.489-1.13-3.752-3.372-3.752zm-.239 12.053c.36 0 .652.324.652.724 0 .4-.292.724-.652.724H5.656c-.36 0-.652-.324-.652-.724 0-.4.293-.724.652-.724h6.587zm0-4.239a.643.643 0 01.632.339.806.806 0 010 .78.643.643 0 01-.632.339H5.656c-.334-.042-.587-.355-.587-.729s.253-.688.587-.729h6.587zM8.17 5.042c.335.041.588.355.588.729 0 .373-.253.687-.588.728H5.665c-.336-.041-.589-.355-.589-.728 0-.374.253-.688.589-.729H8.17z"/>
//                         </svg>  
//                       </span>
//                       Article
//                     </button>
//                   </div>
//                 </div>
//                 <div className="_feed_inner_text_area_btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                   <select 
//                     className="form-select form-select-sm"
//                     value={privacy}
//                     onChange={(e) => setPrivacy(e.target.value)}
//                     style={{ width: 'auto', fontSize: '12px', padding: '4px 24px 4px 8px', borderRadius: '6px', border: '1px solid #E4E6EB', cursor: 'pointer', outline: 'none' }}
//                   >
//                     <option value="public">🌐 Public</option>
//                     <option value="private">🔒 Private</option>
//                   </select>
//                   <button onClick={handleCreatePost} type="button" className="_feed_inner_text_area_btn_link">
//                     <svg className="_mar_img" xmlns="http://www.w3.org/2000/svg" width="14" height="13" fill="none" viewBox="0 0 14 13">
//                       <path fill="#fff" fillRule="evenodd" d="M6.37 7.879l2.438 3.955a.335.335 0 00.34.162c.068-.01.23-.05.289-.247l3.049-10.297a.348.348 0 00-.09-.35.341.341 0 00-.34-.088L1.75 4.03a.34.34 0 00-.247.289.343.343 0 00.16.347L5.666 7.17 9.2 3.597a.5.5 0 01.712.703L6.37 7.88zM9.097 13c-.464 0-.89-.236-1.14-.641L5.372 8.165l-4.237-2.65a1.336 1.336 0 01-.622-1.331c.074-.536.441-.96.957-1.112L11.774.054a1.347 1.347 0 011.67 1.682l-3.05 10.296A1.332 1.332 0 019.098 13z" clipRule="evenodd" />
//                     </svg> <span>Post</span> 
//                   </button>
//                 </div>
//               </div>

//               {/* Mobile Actions Bottom */}
//               <div className="_feed_inner_text_area_bottom_mobile">
//                 <div className="_feed_inner_text_mobile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
//                   <div className="_feed_inner_text_area_item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                     <div className="_feed_inner_text_area_bottom_photo _feed_common">
//                       <button 
//                         type="button" 
//                         onClick={() => setShowImageInput(!showImageInput)} 
//                         className="_feed_inner_text_area_bottom_photo_link"
//                       >
//                         <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">
//                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
//                             <path fill="#666" d="M13.916 0c3.109 0 5.18 2.429 5.18 5.914v8.17c0 3.486-2.072 5.916-5.18 5.916H5.999C2.89 20 .827 17.572.827 14.085v-8.17C.827 2.43 2.897 0 6 0h7.917zm0 1.504H5.999c-2.321 0-3.799 1.735-3.799 4.41v8.17c0 2.68 1.472 4.412 3.799 4.412h7.917c2.328 0 3.807-1.734 3.807-4.411v-8.17c0-2.678-1.478-4.411-3.807-4.411zm.65 8.68l.12.125 1.9 2.147a.803.803 0 01-.016 1.063.642.642 0 01-.894.058l-.076-.074-1.9-2.148a.806.806 0 00-1.205-.028l-.074.087-2.04 2.717c-.722.963-2.02 1.066-2.86.26l-.111-.116-.814-.91a.562.562 0 00-.793-.07l-.075.073-1.4 1.617a.645.645 0 01-.97.029.805.805 0 01-.09-.977l.064-.086 1.4-1.617c.736-.852 1.95-.897 2.734-.137l.114.12.81.905a.587.587 0 00.861.033l.07-.078(2.04-2.718c.81-1.08 2.27-1.19 3.205-.275zM6.831 4.64c1.265 0 2.292 1.125 2.292 2.51 0 1.386-1.027 2.511-2.292 2.511S4.54 8.537 4.54 7.152c0-1.386 1.026-2.51 2.291-2.51zm0 1.504c-.507 0-.918.451-.918 1.007 0 .555.411 1.006.918 1.006.507 0 .919-.451.919-1.006 0-.556-.412-1.007-.919-1.007z"/>
//                           </svg>
//                         </span>
//                       </button>
//                     </div>
//                     <select 
//                       className="form-select form-select-sm"
//                       value={privacy}
//                       onChange={(e) => setPrivacy(e.target.value)}
//                       style={{ width: 'auto', fontSize: '11px', padding: '2px 20px 2px 4px', borderRadius: '6px', border: '1px solid #E4E6EB', cursor: 'pointer', outline: 'none' }}
//                     >
//                       <option value="public">🌐 Public</option>
//                       <option value="private">🔒 Private</option>
//                     </select>
//                   </div>
//                   <div className="_feed_inner_text_area_btn">
//                     <button onClick={handleCreatePost} type="button" className="_feed_inner_text_area_btn_link">
//                       <svg className="_mar_img" xmlns="http://www.w3.org/2000/svg" width="14" height="13" fill="none" viewBox="0 0 14 13">
//                         <path fill="#fff" fillRule="evenodd" d="M6.37 7.879l2.438 3.955a.335.335 0 00.34.162c.068-.01.23-.05.289-.247l3.049-10.297a.348.348 0 00-.09-.35.341.341 0 00-.34-.088L1.75 4.03a.34.34 0 00-.247.289.343.343 0 00.16.347L5.666 7.17 9.2 3.597a.5.5 0 01.712.703L6.37 7.88zM9.097 13c-.464 0-.89-.236-1.14-.641L5.372 8.165l-4.237-2.65a1.336 1.336 0 01-.622-1.331c.074-.536.441-.96.957-1.112L11.774.054a1.347 1.347 0 011.67 1.682l-3.05 10.296A1.332 1.332 0 019.098 13z" clipRule="evenodd" />
//                       </svg> <span>Post</span> 
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Dynamic Posts Feed Map */}
//             {isLoading ? (
//               <div className="text-center p-5 bg-white _b_radious6 _mar_b16">Loading Feed...</div>
//             ) : posts.length === 0 ? (
//               <div className="text-center p-5 bg-white _b_radious6 _mar_b16">No posts available.</div>
//             ) : (
//               posts.map((post) => (
//                 <div key={post.id} className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
                  
//                   {/* Post Content Area */}
//                   <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
//                     <div className="_feed_inner_timeline_post_top">
//                       <div className="_feed_inner_timeline_post_box">
//                         <div className="_feed_inner_timeline_post_box_image">
//                           <img 
//                             src={post.author?.profile_image_url || "/assets/images/post_img.png"} 
//                             onError={(e) => e.target.src = DEFAULT_AVATAR} 
//                             alt="Author" 
//                             className="_post_img" 
//                           />
//                         </div>
//                         <div className="_feed_inner_timeline_post_box_txt">
//                           <h4 className="_feed_inner_timeline_post_box_title">
//                             {post.author ? `${post.author.first_name} ${post.author.last_name}` : 'Anonymous User'}
//                           </h4>
//                           <p className="_feed_inner_timeline_post_box_para">
//                             {post.created_at ? new Date(post.created_at).toLocaleDateString('en-GB') : 'Just now'} . <span className="text-capitalize">{post.privacy || "Public"}</span>
//                           </p>
//                         </div>
//                       </div>
//                       <div className="_feed_inner_timeline_post_box_dropdown">
//                         <div className="_feed_timeline_post_dropdown">
//                           <button type="button" className="_feed_timeline_post_dropdown_link">
//                             <svg xmlns="http://www.w3.org/2000/svg" width="4" height="17" fill="none" viewBox="0 0 4 17">
//                               <circle cx="2" cy="2" r="2" fill="#C4C4C4" />
//                               <circle cx="2" cy="8" r="2" fill="#C4C4C4" />
//                               <circle cx="2" cy="15" r="2" fill="#C4C4C4" />
//                             </svg>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                     <h4 className="_feed_inner_timeline_post_title mt-3">{post.text_content || "-No content available"}</h4>
//                     {post.image_url && (
//                       <div className="_feed_inner_timeline_image mt-2">
//                         <img src={post.image_url} alt="Attachment" className="_time_img" />
//                       </div>
//                     )}
//                   </div>

//                   {/* Reaction Meta counts */}
//                   <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                     <div 
//                       className="_feed_inner_timeline_total_reacts_image" 
//                       onClick={() => handleGetPostEngagement(post.id)}
//                       style={{ cursor: 'pointer' }}
//                     >
//                       <img src="/assets/images/react_img1.png" alt="Image" className="_react_img1" />
//                       <img src="/assets/images/react_img2.png" alt="Image" className="_react_img" />
//                       <p className="_feed_inner_timeline_total_reacts_para">
//                         {post.likes_count || 0} Likes
//                       </p>
//                     </div>
//                     <div className="_feed_inner_timeline_total_reacts_txt">
//                       <p className="_feed_inner_timeline_total_reacts_para1" onClick={() => handleLoadComments(post.id)} style={{ cursor: 'pointer' }}>
//                         <a href="#0" onClick={(e) => e.preventDefault()}>
//                           <span>{post.comments_count || 0}</span> Comments
//                         </a>
//                       </p>
//                     </div>
//                   </div>

//                   {/* Likes, Comments & Share Reaction Actions Bar */}
//                   <div className="_feed_inner_timeline_reaction">
//                     <button 
//                       onClick={() => handleToggleLikeOnPost(post.id)} 
//                       className={`_feed_reaction ${post.is_liked_by_me ? '_feed_reaction_active' : ''}`}
//                       style={{ background: 'none', border: 'none' }}
//                     >
//                       <span className="_feed_inner_timeline_reaction_link"> 
//                         <span>
//                           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={post.is_liked_by_me ? "#1890FF" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-thumbs-up _mar_img" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
//                             <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
//                           </svg>
//                           {post.is_liked_by_me ? 'Liked' : 'Like'}
//                         </span>
//                       </span>
//                     </button>

//                     <button 
//                       onClick={() => handleLoadComments(post.id)}
//                       className="_feed_inner_timeline_reaction_comment _feed_reaction"
//                       style={{ background: 'none', border: 'none' }}
//                     >
//                       <span className="_feed_inner_timeline_reaction_link"> 
//                         <span>
//                           <svg className="_reaction_svg" xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21">
//                             <path stroke="#000" d="M1 10.5c0-.464 0-.696.009-.893A9 9 0 019.607 1.01C9.804 1 10.036 1 10.5 1v0c.464 0 .696 0 .893.009a9 9 0 018.598 8.598c.009.197.009.429.009.893v6.046c0 1.36 0 2.041-.317 2.535a2 2 0 01-.602.602c-.494.317-1.174.317-2.535.317H10.5c-.464 0-.696 0-.893-.009a9 9 0 01-8.598-8.598C1 11.196 1 10.964 1 10.5v0z"/>
//                             <path stroke="#000" strokeLinecap="round" strokeLinejoin="round" d="M6.938 9.313h7.125M10.5 14.063h3.563"/>
//                           </svg>                                                      
//                           View Comments
//                         </span>
//                       </span>
//                     </button>

//                     <button className="_feed_inner_timeline_reaction_share _feed_reaction" style={{ background: 'none', border: 'none' }}>
//                       <span className="_feed_inner_timeline_reaction_link"> 
//                         <span>
//                           <svg className="_reaction_svg" xmlns="http://www.w3.org/2000/svg" width="24" height="21" fill="none" viewBox="0 0 24 21">
//                             <path stroke="#000" strokeLinejoin="round" d="M23 10.5L12.917 1v5.429C3.267 6.429 1 13.258 1 20c2.785-3.52 5.248-5.429 11.917-5.429V20L23 10.5z"/>
//                           </svg>                                                 
//                           Share
//                         </span>
//                       </span>
//                     </button>
//                   </div>

//                   {/* Active Comments Panel */}
//                   {activeComments[post.id] && (
//                     <div className="px-4 mt-3">
//                       {activeComments[post.id].map((comment) => (
//                         <div key={comment.id} className="mb-3">
                          
//                           {/* Top-Level Comment Row */}
//                           <div className="bg-light p-2 rounded d-flex gap-2 align-items-start" style={{ borderLeft: '3px solid #007bff' }}>
//                             <img 
//                               src={comment.user?.profile_image_url || DEFAULT_AVATAR} 
//                               onError={(e) => e.target.src = DEFAULT_AVATAR} 
//                               style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
//                               alt="Avatar" 
//                             />
//                             <div className="w-100">
//                               <div>
//                                 <strong>{comment.user ? `${comment.user.first_name} ${comment.user.last_name}` : 'User'}: </strong>
//                                 <span>{comment.text_content}</span>
//                               </div>
                              
//                               {/* Top-Level Actions */}
//                               <div className="text-muted mt-1" style={{ fontSize: '11px' }}>
//                                 <span className="me-3" style={{ cursor: 'pointer', fontWeight: comment.is_liked_by_me ? 'bold' : 'normal', color: comment.is_liked_by_me ? '#007bff' : 'inherit' }} onClick={() => handleToggleLikeOnComment(post.id, comment.id)}>
//                                   {comment.is_liked_by_me ? 'Unlike' : 'Like'} ({comment.likes_count || 0})
//                                 </span>
//                                 <span className="me-3" style={{ cursor: 'pointer', fontWeight: '500' }} onClick={() => setActiveReplyBoxId(activeReplyBoxId === comment.id ? null : comment.id)}>
//                                   Reply
//                                 </span>
//                                 <span style={{ cursor: 'pointer' }} onClick={() => handleGetCommentEngagement(comment.id)}>
//                                   View Engagement
//                                 </span>
//                               </div>
//                             </div>
//                           </div>

//                           {/* Nested Replies Loop */}
//                           {comment.replies && comment.replies.length > 0 && (
//                             <div className="ms-5 mt-2 ps-2" style={{ borderLeft: '2px solid #e4e6eb' }}>
//                               {comment.replies.map((reply) => (
//                                 <div key={reply.id} className="bg-light p-2 rounded mb-2 d-flex gap-2 align-items-start" style={{ scale: '0.95' }}>
//                                   <img 
//                                     src={reply.user?.profile_image_url || DEFAULT_AVATAR} 
//                                     onError={(e) => e.target.src = DEFAULT_AVATAR} 
//                                     style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
//                                     alt="Reply Avatar" 
//                                   />
//                                   <div className="w-100">
//                                     <div>
//                                       <strong>{reply.user ? `${reply.user.first_name} ${reply.user.last_name}` : 'User'}: </strong>
//                                       <span>{reply.text_content}</span>
//                                     </div>
//                                     <div className="text-muted mt-1" style={{ fontSize: '10px' }}>
//                                       <span className="me-3" style={{ cursor: 'pointer', fontWeight: reply.is_liked_by_me ? 'bold' : 'normal', color: reply.is_liked_by_me ? '#007bff' : 'inherit' }} onClick={() => handleToggleLikeOnComment(post.id, reply.id)}>
//                                         {reply.is_liked_by_me ? 'Unlike' : 'Like'} ({reply.likes_count || 0})
//                                       </span>
//                                       <span style={{ cursor: 'pointer' }} onClick={() => handleGetCommentEngagement(reply.id)}>
//                                         View Engagement
//                                       </span>
//                                     </div>
//                                   </div>
//                                 </div>
//                               ))}
//                             </div>
//                           )}

//                           {/* Inline Reply Entry Box */}
//                           {activeReplyBoxId === comment.id && (
//                             <div className="input-group mt-2 ms-5 w-auto">
//                               <input 
//                                 type="text" 
//                                 className="form-control form-control-sm" 
//                                 placeholder="Write a reply..."
//                                 value={replyInputs[comment.id] || ''}
//                                 onChange={(e) => setReplyInputs({ ...replyInputs, [comment.id]: e.target.value })}
//                                 style={{ fontSize: '13px' }}
//                               />
//                               <button className="btn btn-secondary btn-sm" type="button" onClick={() => handleAddComment(post.id, comment.id)}>
//                                 Reply
//                               </button>
//                             </div>
//                           )}

//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   {/* Main Top-Level Comment Entry Field */}
//                   <div className="_feed_inner_timeline_cooment_area px-4 mt-2"> 
//                     <div className="_feed_inner_comment_box">
//                       <div className="_feed_inner_comment_box_form" style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//                         <div className="_feed_inner_comment_box_content" style={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
//                           <div className="_feed_inner_comment_box_content_image" style={{ marginRight: '10px' }}>
//                             <img src="/assets/images/txt_img.png" onError={(e) => e.target.src = DEFAULT_AVATAR} alt="" className="_comment_img" />
//                           </div>
//                           <div className="_feed_inner_comment_box_content_txt" style={{ flexGrow: 1 }}>
//                             <input 
//                               type="text" 
//                               className="form-control" 
//                               placeholder="Write a comment..." 
//                               value={commentInputs[post.id] || ''}
//                               onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
//                               style={{ borderRadius: '6px', fontSize: '14px', border: '1px solid #E4E6EB', padding: '8px 12px' }}
//                             />
//                           </div>
//                         </div>
//                         <div className="_feed_inner_comment_box_icon" style={{ marginLeft: '10px' }}>
//                           <button type="button" onClick={() => handleAddComment(post.id)} className="btn btn-primary btn-sm" style={{ borderRadius: '6px' }}>
//                             Comment
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                 </div>
//               ))
//             )}

//             {isFetchingMore && (
//               <div className="text-center p-3 bg-white _b_radious6 _mar_b16" style={{ fontWeight: '500', color: '#666' }}>
//                 Loading more posts...
//               </div>
//             )}

//           </div>
//         </div>
//       </div>
//       {/* Layout Middle */}

//       {/* Engagement Likers Modal */}
//       {showEngagementModal && (
//         <div 
//           className="modal fade show" 
//           style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }} 
//           tabIndex="-1"
//           onClick={() => setShowEngagementModal(false)}
//         >
//           <div className="modal-dialog modal-dialog-centered modal-sm" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-content" style={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
//               <div className="modal-header py-2 px-3" style={{ borderBottom: '1px solid #E4E6EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <h5 className="modal-title" style={{ fontSize: '15px', fontWeight: '600', margin: 0 }}>{engagementTitle}</h5>
//                 <button 
//                   type="button" 
//                   className="btn-close" 
//                   onClick={() => setShowEngagementModal(false)}
//                   style={{ border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer', padding: '0 4px' }}
//                 >✕</button>
//               </div>
//               <div className="modal-body p-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
//                 {engagementUsers.length === 0 ? (
//                   <p className="text-muted text-center mb-0" style={{ fontSize: '13px' }}>No likes yet.</p>
//                 ) : (
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//                     {engagementUsers.map((user) => (
//                       <div key={user.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//                         <img 
//                           src={user.profile_image_url || DEFAULT_AVATAR} 
//                           onError={(e) => e.target.src = DEFAULT_AVATAR}
//                           alt="Avatar" 
//                           style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
//                         />
//                         <span style={{ fontSize: '13px', fontWeight: '500', color: '#050505' }}>
//                           {user.first_name} {user.last_name}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

import React, { useState, useEffect, useRef } from 'react';
import CommentActions from "../actions/CommentActions"; 
import PostActions from "../actions/PostActions";       

// Safe placeholder image paths to guarantee styling metrics stay fully intact
const DEFAULT_AVATAR = "/assets/images/txt_img.png";
const DUMMY_POST_IMAGE = "/assets/images/timeline_img.png";

export default function FeedContent() {
  const [posts, setPosts] = useState([]);
  const [postText, setPostText] = useState('');
  const [commentInputs, setCommentInputs] = useState({}); 
  const [replyInputs, setReplyInputs] = useState({}); // Tracking separate lines for unique active reply strings
  const [activeReplyBoxId, setActiveReplyBoxId] = useState(null); // Which comment text input field is currently expanded
  const [activeComments, setActiveComments] = useState({}); 
  const [isLoading, setIsLoading] = useState(true);

  // New features state
  const [privacy, setPrivacy] = useState('public');
  const [showImageInput, setShowImageInput] = useState(false);
  const [postImage, setPostImage] = useState('');
  const [showEngagementModal, setShowEngagementModal] = useState(false);
  const [engagementUsers, setEngagementUsers] = useState([]);
  const [engagementTitle, setEngagementTitle] = useState('Liked by');

  // Pagination states
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  // Staging refs to completely avoid closure stale state in async event listeners
  const stateRef = useRef({ page: 1, hasMore: true, isLoading: true, isFetchingMore: false });
  const containerRef = useRef(null);

  useEffect(() => {
    stateRef.current = { page, hasMore, isLoading, isFetchingMore };
  }, [page, hasMore, isLoading, isFetchingMore]);

  useEffect(() => {
    fetchMainFeed(1, true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const { page: currentPage, hasMore: moreAvailable, isLoading: loading, isFetchingMore: fetchingMore } = stateRef.current;
      
      if (loading || fetchingMore || !moreAvailable) return;

      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;

      // Trigger when scrolling within 200px of the container's bottom
      if (clientHeight + scrollTop >= scrollHeight - 200) {
        const nextPage = currentPage + 1;
        setPage(nextPage);
        fetchMainFeed(nextPage, false);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const fetchMainFeed = async (pageNumber = 1, isInitial = false) => {
    try {
      if (isInitial) {
        setIsLoading(true);
      } else {
        setIsFetchingMore(true);
      }
      
      const response = await PostActions.getMainFeed({ page: pageNumber, size: 10 });
      const fetchedPosts = response.data?.data || response.data || [];
      
      if (Array.isArray(fetchedPosts)) {
        if (isInitial) {
          setPosts(fetchedPosts);
        } else {
          setPosts(prev => {
            const prevIds = new Set(prev.map(p => p.id));
            const newPostsFiltered = fetchedPosts.filter(p => !prevIds.has(p.id));
            return [...prev, ...newPostsFiltered];
          });
        }
        
        if (fetchedPosts.length < 10) {
          setHasMore(false);
        } else {
          setHasMore(true);
        }
      }
    } catch (error) {
      console.error("Error fetching main feed:", error);
      if (isInitial) setPosts([]);
    } finally {
      setIsLoading(false);
      setIsFetchingMore(false);
    }
  };

  const handleCreatePost = async (e) => {
    if (e) e.preventDefault();
    if (!postText.trim()) return;

    try {
      const payload = { 
        text_content: postText.trim(), 
        privacy: privacy,
        image_url: postImage.trim() || null
      }; 
      const response = await PostActions.createPost(payload);
      const newPost = response.data?.data || response.data;
      if (newPost) {
        setPosts([newPost, ...posts]);
        setPostText('');
        setPostImage('');
        setShowImageInput(false);
        setPrivacy('public');
      }
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const handleToggleLikeOnPost = async (postId) => {
    try {
      const response = await PostActions.toggleLikeOnPost(postId);
      const updatedPostData = response.data?.data || response.data;
      
      setPosts(posts.map(p => {
        if (p.id === postId) {
          if (updatedPostData && typeof updatedPostData === 'object' && updatedPostData.id) {
            return { ...p, ...updatedPostData };
          }
          return {
            ...p,
            is_liked_by_me: !p.is_liked_by_me,
            likes_count: p.is_liked_by_me ? p.likes_count - 1 : p.likes_count + 1
          };
        }
        return p;
      }));
    } catch (error) {
      console.error("Error toggling like on post:", error);
    }
  };

  const openEngagementModal = (users, title) => {
    setEngagementUsers(users);
    setEngagementTitle(title);
    setShowEngagementModal(true);
  };

  const handleGetPostEngagement = async (postId) => {
    try {
      const response = await PostActions.getPostEngagement(postId);
      const likers = response.data?.data?.liked_by || response.data?.liked_by || [];
      openEngagementModal(likers, "Liked by");
    } catch (error) {
      console.error("Error fetching post engagement:", error);
    }
  };

  const handleLoadComments = async (postId) => {
    try {
      const response = await CommentActions.getCommentsForPost(postId);
      const commentsList = response.data?.data || response.data || [];
      setActiveComments(prev => ({ ...prev, [postId]: commentsList }));
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  const handleAddComment = async (postId, parentCommentId = null) => {
    const text = parentCommentId ? replyInputs[parentCommentId] : commentInputs[postId];
    if (!text || !text.trim()) return;

    try {
      const payload = { 
        text_content: text.trim(),
        parent_comment_id: parentCommentId 
      };
      
      await CommentActions.addCommentToPost(postId, payload);
      
      if (parentCommentId) {
        setReplyInputs(prev => ({ ...prev, [parentCommentId]: '' }));
        setActiveReplyBoxId(null);
      } else {
        setCommentInputs(prev => ({ ...prev, [postId]: '' }));
      }
      
      await handleLoadComments(postId);
      
      if (!parentCommentId) {
        setPosts(posts.map(p => p.id === postId ? { ...p, comments_count: p.comments_count + 1 } : p));
      }
    } catch (error) {
      console.error("Error submitting response:", error);
    }
  };

  const handleToggleLikeOnComment = async (postId, commentId) => {
    try {
      await CommentActions.toggleLikeOnComment(commentId);
      await handleLoadComments(postId);
    } catch (error) {
      console.error("Error toggling like on comment:", error);
    }
  };

  const handleGetCommentEngagement = async (commentId) => {
    try {
      const response = await CommentActions.getCommentEngagement(commentId);
      const likers = response.data?.data?.liked_by || response.data?.liked_by || [];
      openEngagementModal(likers, "Liked by");
    } catch (error) {
      console.error("Error getting comment engagement:", error);
    }
  };

  return (
    <>
      {/* Layout Middle */}
      <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
        <div ref={containerRef} className="_layout_middle_wrap">
          <div className="_layout_middle_inner">
            
            {/* Desktop Stories Area */}
            <div className="_feed_inner_ppl_card _mar_b16">
              <div className="_feed_inner_story_arrow">
                <button type="button" className="_feed_inner_story_arrow_btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" fill="none" viewBox="0 0 9 8">
                    <path fill="#fff" d="M8 4l.366-.341.318.341-.318.341L8 4zm-7 .5a.5.5 0 010-1v1zM5.566.659l2.8 3-.732.682-2.8-3L5.566.66zm2.8 3.682l-2.8 3-.732-.682 2.8-3 .732.682zM8 4.5H1v-1h7v1z" />
                  </svg>
                </button>
              </div>
              <div className="row">
                <div className="col-xl-3 col-lg-3 col-md-4 col-sm-4 col">
                  <div className="_feed_inner_profile_story _b_radious6 ">
                    <div className="_feed_inner_profile_story_image">
                      <img src="/assets/images/card_ppl1.png" alt="Image" className="_profile_story_img" />
                      <div className="_feed_inner_story_txt">
                        <div className="_feed_inner_story_btn">
                          <button className="_feed_inner_story_btn_link">
                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
                              <path stroke="#fff" strokeLinecap="round" d="M.5 4.884h9M4.884 9.5v-9" />
                            </svg>
                          </button>
                        </div>
                        <p className="_feed_inner_story_para">Your Story</p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Story List mapping */}
                {['card_ppl2.png', 'card_ppl3.png', 'card_ppl4.png'].map((img, idx) => (
                  <div key={idx} className={`col-xl-3 col-lg-3 col-md-4 col-sm-4 ${idx === 1 ? '_custom_mobile_none' : idx === 2 ? '_custom_none' : 'col'}`}>
                    <div className="_feed_inner_public_story _b_radious6">
                      <div className="_feed_inner_public_story_image">
                        <img src={`/assets/images/${img}`} alt="Image" className="_public_story_img" />
                        <div className="_feed_inner_pulic_story_txt">
                          <p className="_feed_inner_pulic_story_para">Ryan Roslansky</p>
                        </div>
                        <div className="_feed_inner_public_mini">
                          <img src="/assets/images/mini_pic.png" alt="Image" className="_public_mini_img" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Stories Area */}
            <div className="_feed_inner_ppl_card_mobile _mar_b16">
              <div className="_feed_inner_ppl_card_area">
                <ul className="_feed_inner_ppl_card_area_list">
                  <li className="_feed_inner_ppl_card_area_item">
                    <a href="#0" className="_feed_inner_ppl_card_area_link">
                      <div className="_feed_inner_ppl_card_area_story">
                        <img src="/assets/images/mobile_story_img.png" alt="Image" className="_card_story_img" />
                        <div className="_feed_inner_ppl_btn">
                          <button className="_feed_inner_ppl_btn_link" type="button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" viewBox="0 0 12 12">
                              <path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M6 2.5v7M2.5 6h7"/>
                            </svg>	  
                          </button>
                        </div>
                      </div>
                      <p className="_feed_inner_ppl_card_area_link_txt">Your Story</p>
                    </a>
                  </li>
                  {[1, 2, 1, 2, 1, 2].map((num, i) => (
                    <li key={i} className="_feed_inner_ppl_card_area_item">
                      <a href="#0" className="_feed_inner_ppl_card_area_link">
                        <div className={num === 1 ? "_feed_inner_ppl_card_area_story_active" : "_feed_inner_ppl_card_area_story_inactive"}>
                          <img src={`/assets/images/mobile_story_img${num}.png`} alt="Image" className="_card_story_img1" />
                        </div>
                        <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Create Post Text Box Area */}
            <div className="_feed_inner_text_area _b_radious6 _padd_b24 _padd_t24 _padd_r24 _padd_l24 _mar_b16">
              <div className="_feed_inner_text_area_box" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', width: '100%', alignItems: 'flex-start' }}>
                  <div className="_feed_inner_text_area_box_image" style={{ marginRight: '12px' }}>
                    <img src="/assets/images/txt_img.png" onError={(e) => e.target.src = DEFAULT_AVATAR} alt="User" className="_txt_img" />
                  </div>
                  <div className="form-floating _feed_inner_text_area_box_form" style={{ flexGrow: 1 }}>
                    <textarea 
                      className="form-control _textarea" 
                      placeholder="Write something ..." 
                      id="floatingTextarea"
                      value={postText}
                      onChange={(e) => setPostText(e.target.value)}
                      style={{ minHeight: '60px' }}
                    ></textarea>
                    {!postText && (
                      <label className="_feed_textarea_label" htmlFor="floatingTextarea">Write something ...
                        <svg xmlns="http://www.w3.org/2000/svg" width="23" height="24" fill="none" viewBox="0 0 23 24">
                          <path fill="#666" d="M19.504 19.209c.332 0 .601.289.601.646 0 .326-.226.596-.52.64l-.081.005h-6.276c-.332 0-.602-.289-.602-.645 0-.327.227-.597.52-.64l.082-.006h6.276zM13.4 4.417c1.139-1.223 2.986-1.223 4.125 0l1.182 1.268c1.14 1.223 1.14 3.205 0 4.427L9.82 19.649a2.619 2.619 0 01-1.916.85h-3.64c-.337 0-.61-.298-.6-.66l.09-3.941a3.019 3.019 0 01.794-1.982l8.852-9.5zm-.688 2.562l-7.313 7.85a1.68 1.68 0 00-.441 1.101l-.077 3.278h3.023c.356 0 .698-.133.968-.376l.098-.096 7.35-7.887-3.608-3.87zm3.962-1.65a1.633 1.633 0 00-2.423 0l-.688.737 3.606 3.87.688-.737c.631-.678.666-1.755.105-2.477l-.105-.124-1.183-1.268z" />
                        </svg>
                      </label>
                    )}
                  </div>
                </div>
                {showImageInput && (
                  <div className="w-100 mt-2" style={{ paddingLeft: '52px' }}>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="Paste Image URL here (e.g., https://example.com/image.jpg)" 
                      value={postImage}
                      onChange={(e) => setPostImage(e.target.value)}
                      style={{ borderRadius: '6px', fontSize: '13px', border: '1px solid #E4E6EB', padding: '6px 12px' }}
                    />
                  </div>
                )}
              </div>

              {/* Create Post Action Buttons */}
              <div className="_feed_inner_text_area_bottom">
                <div className="_feed_inner_text_area_item">
                  <div className="_feed_inner_text_area_bottom_photo _feed_common">
                    <button 
                      type="button" 
                      onClick={() => setShowImageInput(!showImageInput)} 
                      className="_feed_inner_text_area_bottom_photo_link"
                    > 
                      <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
                          <path fill="#666" d="M13.916 0c3.109 0 5.18 2.429 5.18 5.914v8.17c0 3.486-2.072 5.916-5.18 5.916H5.999C2.89 20 .827 17.572.827 14.085v-8.17C.827 2.43 2.897 0 6 0h7.917zm0 1.504H5.999c-2.321 0-3.799 1.735-3.799 4.41v8.17c0 2.68 1.472 4.412 3.799 4.412h7.917c2.328 0 3.807-1.734 3.807-4.411v-8.17c0-2.678-1.478-4.411-3.807-4.411zm.65 8.68l.12.125 1.9 2.147a.803.803 0 01-.016 1.063.642.642 0 01-.894.058l-.076-.074-1.9-2.148a.806.806 0 00-1.205-.028l-.074.087-2.04 2.717c-.722.963-2.02 1.066-2.86.26l-.111-.116-.814-.91a.562.562 0 00-.793-.07l-.075.073-1.4 1.617a.645.645 0 01-.97.029.805.805 0 01-.09-.977l.064-.086 1.4-1.617c.736-.852 1.95-.897 2.734-.137l.114.12.81.905a.587.587 0 00.861.033l.07-.078c2.04-2.718c.81-1.08 2.27-1.19 3.205-.275zM6.831 4.64c1.265 0 2.292 1.125 2.292 2.51 0 1.386-1.027 2.511-2.292 2.511S4.54 8.537 4.54 7.152c0-1.386 1.026-2.51 2.291-2.51zm0 1.504c-.507 0-.918.451-.918 1.007 0 .555.411 1.006.918 1.006.507 0 .919-.451.919-1.006 0-.556-.412-1.007-.919-1.007z"/>
                        </svg>
                      </span>
                      Photo
                    </button>
                  </div>
                  <div className="_feed_inner_text_area_bottom_video _feed_common">
                    <button type="button" className="_feed_inner_text_area_bottom_photo_link"> 
                      <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">   
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="24" fill="none" viewBox="0 0 22 24">
                          <path fill="#666" d="M11.485 4.5c2.213 0 3.753 1.534 3.917 3.784l2.418-1.082c1.047-.468 2.188.327 2.271 1.533l.005.141v6.64c0 1.237-1.103 2.093-2.155 1.72l-.121-.047-2.418-1.083c-.164 2.25-1.708 3.785-3.917 3.785H5.76c-2.343 0-3.932-1.72-3.932-4.188V8.688c0-2.47 1.589-4.188 3.932-4.188h5.726zm0 1.5H5.76C4.169 6 3.197 7.05 3.197 8.688v7.015c0 1.636.972 2.688 2.562 2.688h5.726c1.586 0 2.562-1.054 2.562-2.688v-.686-6.329c0-1.636-.973-2.688-2.562-2.688zM18.4 8.57l-.062.02-2.921 1.306v4.596l2.921 1.307c.165.073.343-.036.38-.215l.008-.07V8.876c0-.195-.16-.334-.326-.305z"/>
                        </svg>    
                      </span>
                      Video
                    </button>
                  </div>
                  <div className="_feed_inner_text_area_bottom_event _feed_common">
                    <button type="button" className="_feed_inner_text_area_bottom_photo_link"> 
                      <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">  
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="24" fill="none" viewBox="0 0 22 24">
                          <path fill="#666" d="M14.371 2c.32 0 .585.262.627.603l.005.095v.788c2.598.195 4.188 2.033 4.18 5v8.488c0 3.145-1.786 5.026-4.656 5.026H7.395C4.53 22 2.74 20.087 2.74 16.904V8.486c0-2.966 1.596-4.804 4.187-5v-.788c0-.386.283-.698.633-.698.32 0 .584.262.626.603l.006.095v.771h5.546v-.771c0-.386.284-.698.633-.698zm3.546 8.283H4.004l.001 6.621c0 2.325 1.137 3.616 3.183 3.697l.207.004h7.132c2.184 0 3.39-1.271 3.39-3.63v-6.692zm-3.202 5.853c.349 0 .632.312.632.698 0 .353-.238.645-.546.691l-.086.006c-.357 0-.64-.312-.64-.697 0-.354.237-.645.546-.692l.094-.006zm-3.742 0c.35 0 .632.312.632.698 0 .353-.238.645-.546.691l-.086.006c-.357 0-.64-.312-.64-.697 0-.354.238-.645.546-.692l.094-.006zm-3.75 0c.35 0 .633.312.633.698 0 .353-.238.645-.547.691l-.093.006c-.35 0-.633-.312-.633-.697 0-.354.238-.645.547-.692l.094-.006zm7.492-3.615c.349 0 .632.312.632.697 0 .354-.238.645-.546.692l-.086.006c-.357 0-.64-.312-.64-.698 0-.353.237-.645.546-.691l.094-.006zm-3.742 0c.35 0 .632.312.632.697 0 .354-.238.645-.546.692l-.086.006c-.357 0-.64-.312-.64-.698 0-.353.238-.645.546-.691l.094-.006zm-3.75 0c.35 0 .633.312.633.697 0 .354-.238.645-.547.692l-.093.006c-.35 0-.633-.312-.633-.698 0-.353.238-.645.547-.691l.094-.006zm6.515-7.657H8.192v.895c0 .385-.283.698-.633.698-.32 0-.584-.263-.626-.603l-.006-.095v-.874c-1.886.173-2.922 1.422-2.922 3.6v.402h13.912v-.403c.007-2.181-1.024-3.427-2.914-3.599v.874c0 .385-.283.698-.632.698-.32 0-.585-.263-.627-.603l-.005-.095v-.895z"/>
                        </svg>  
                      </span>
                      Event
                    </button>
                  </div>
                  <div className="_feed_inner_text_area_bottom_article _feed_common">
                    <button type="button" className="_feed_inner_text_area_bottom_photo_link"> 
                      <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img"> 
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" fill="none" viewBox="0 0 18 20">
                          <path fill="#666" d="M12.49 0c2.92 0 4.665 1.92 4.693 5.132v9.659c0 3.257-1.75 5.209-4.693 5.209H5.434c-.377 0-.734-.032-1.07-.095l-.2-.041C2 19.371.74 17.555.74 14.791V5.209c0-.334.019-.654.055-.96C1.114 1.564 2.799 0 5.434 0h7.056zm-.008 1.457H5.434c-2.244 0-3.381 1.263-3.381 3.752v9.582c0 2.489 1.137 3.752 3.38 3.752h7.049c2.242 0 3.372-1.263 3.372-3.752V5.209c0-2.489-1.13-3.752-3.372-3.752zm-.239 12.053c.36 0 .652.324.652.724 0 .4-.292.724-.652.724H5.656c-.36 0-.652-.324-.652-.724 0-.4.293-.724.652-.724h6.587zm0-4.239a.643.643 0 01.632.339.806.806 0 010 .78.643.643 0 01-.632.339H5.656c-.334-.042-.587-.355-.587-.729s.253-.688.587-.729h6.587zM8.17 5.042c.335.041.588.355.588.729 0 .373-.253.687-.588.728H5.665c-.336-.041-.589-.355-.589-.728 0-.374.253-.688.589-.729H8.17z"/>
                        </svg>  
                      </span>
                      Article
                    </button>
                  </div>
                </div>
                <div className="_feed_inner_text_area_btn" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <select 
                    className="form-select form-select-sm"
                    value={privacy}
                    onChange={(e) => setPrivacy(e.target.value)}
                    style={{ width: 'auto', fontSize: '12px', padding: '4px 24px 4px 8px', borderRadius: '6px', border: '1px solid #E4E6EB', cursor: 'pointer', outline: 'none' }}
                  >
                    <option value="public">🌐 Public</option>
                    <option value="private">🔒 Private</option>
                  </select>
                  <button onClick={handleCreatePost} type="button" className="_feed_inner_text_area_btn_link">
                    <svg className="_mar_img" xmlns="http://www.w3.org/2000/svg" width="14" height="13" fill="none" viewBox="0 0 14 13">
                      <path fill="#fff" fillRule="evenodd" d="M6.37 7.879l2.438 3.955a.335.335 0 00.34.162c.068-.01.23-.05.289-.247l3.049-10.297a.348.348 0 00-.09-.35.341.341 0 00-.34-.088L1.75 4.03a.34.34 0 00-.247.289.343.343 0 00.16.347L5.666 7.17 9.2 3.597a.5.5 0 01.712.703L6.37 7.88zM9.097 13c-.464 0-.89-.236-1.14-.641L5.372 8.165l-4.237-2.65a1.336 1.336 0 01-.622-1.331c.074-.536.441-.96.957-1.112L11.774.054a1.347 1.347 0 011.67 1.682l-3.05 10.296A1.332 1.332 0 019.098 13z" clipRule="evenodd" />
                    </svg> <span>Post</span> 
                  </button>
                </div>
              </div>

              {/* Mobile Actions Bottom */}
              <div className="_feed_inner_text_area_bottom_mobile">
                <div className="_feed_inner_text_mobile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <div className="_feed_inner_text_area_item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="_feed_inner_text_area_bottom_photo _feed_common">
                      <button 
                        type="button" 
                        onClick={() => setShowImageInput(!showImageInput)} 
                        className="_feed_inner_text_area_bottom_photo_link"
                      >
                        <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
                            <path fill="#666" d="M13.916 0c3.109 0 5.18 2.429 5.18 5.914v8.17c0 3.486-2.072 5.916-5.18 5.916H5.999C2.89 20 .827 17.572.827 14.085v-8.17C.827 2.43 2.897 0 6 0h7.917zm0 1.504H5.999c-2.321 0-3.799 1.735-3.799 4.41v8.17c0 2.68 1.472 4.412 3.799 4.412h7.917c2.328 0 3.807-1.734 3.807-4.411v-8.17c0-2.678-1.478-4.411-3.807-4.411zm.65 8.68l.12.125 1.9 2.147a.803.803 0 01-.016 1.063.642.642 0 01-.894.058l-.076-.074-1.9-2.148a.806.806 0 00-1.205-.028l-.074.087-2.04 2.717c-.722.963-2.02 1.066-2.86.26l-.111-.116-.814-.91a.562.562 0 00-.793-.07l-.075.073-1.4 1.617a.645.645 0 01-.97.029.805.805 0 01-.09-.977l.064-.086 1.4-1.617c.736-.852 1.95-.897 2.734-.137l.114.12.81.905a.587.587 0 00.861.033l.07-.078c2.04-2.718c.81-1.08 2.27-1.19 3.205-.275zM6.831 4.64c1.265 0 2.292 1.125 2.292 2.51 0 1.386-1.027 2.511-2.292 2.511S4.54 8.537 4.54 7.152c0-1.386 1.026-2.51 2.291-2.51zm0 1.504c-.507 0-.918.451-.918 1.007 0 .555.411 1.006.918 1.006.507 0 .919-.451.919-1.006 0-.556-.412-1.007-.919-1.007z"/>
                          </svg>
                        </span>
                      </button>
                    </div>
                    <select 
                      className="form-select form-select-sm"
                      value={privacy}
                      onChange={(e) => setPrivacy(e.target.value)}
                      style={{ width: 'auto', fontSize: '11px', padding: '2px 20px 2px 4px', borderRadius: '6px', border: '1px solid #E4E6EB', cursor: 'pointer', outline: 'none' }}
                    >
                      <option value="public">🌐 Public</option>
                      <option value="private">🔒 Private</option>
                    </select>
                  </div>
                  <div className="_feed_inner_text_area_btn">
                    <button onClick={handleCreatePost} type="button" className="_feed_inner_text_area_btn_link">
                      <svg className="_mar_img" xmlns="http://www.w3.org/2000/svg" width="14" height="13" fill="none" viewBox="0 0 14 13">
                        <path fill="#fff" fillRule="evenodd" d="M6.37 7.879l2.438 3.955a.335.335 0 00.34.162c.068-.01.23-.05.289-.247l3.049-10.297a.348.348 0 00-.09-.35.341.341 0 00-.34-.088L1.75 4.03a.34.34 0 00-.247.289.343.343 0 00.16.347L5.666 7.17 9.2 3.597a.5.5 0 01.712.703L6.37 7.88zM9.097 13c-.464 0-.89-.236-1.14-.641L5.372 8.165l-4.237-2.65a1.336 1.336 0 01-.622-1.331c.074-.536.441-.96.957-1.112L11.774.054a1.347 1.347 0 011.67 1.682l-3.05 10.296A1.332 1.332 0 019.098 13z" clipRule="evenodd" />
                      </svg> <span>Post</span> 
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Posts Feed Map */}
            {isLoading ? (
              <div className="text-center p-5 bg-white _b_radious6 _mar_b16">Loading Feed...</div>
            ) : posts.length === 0 ? (
              <div className="text-center p-5 bg-white _b_radious6 _mar_b16">No posts available.</div>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
                  
                  {/* Post Content Area */}
                  <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
                    <div className="_feed_inner_timeline_post_top">
                      <div className="_feed_inner_timeline_post_box">
                        <div className="_feed_inner_timeline_post_box_image">
                          <img 
                            src={post.author?.profile_image_url || "/assets/images/post_img.png"} 
                            onError={(e) => e.target.src = DEFAULT_AVATAR} 
                            alt="Author" 
                            className="_post_img" 
                          />
                        </div>
                        <div className="_feed_inner_timeline_post_box_txt">
                          <h4 className="_feed_inner_timeline_post_box_title">
                            {post.author ? `${post.author.first_name} ${post.author.last_name}` : 'Anonymous User'}
                          </h4>
                          <p className="_feed_inner_timeline_post_box_para">
                            {post.created_at ? new Date(post.created_at).toLocaleDateString('en-GB') : 'Just now'} . <span className="text-capitalize">{post.privacy || "Public"}</span>
                          </p>
                        </div>
                      </div>
                      <div className="_feed_inner_timeline_post_box_dropdown">
                        <div className="_feed_timeline_post_dropdown">
                          <button type="button" className="_feed_timeline_post_dropdown_link">
                            <svg xmlns="http://www.w3.org/2000/svg" width="4" height="17" fill="none" viewBox="0 0 4 17">
                              <circle cx="2" cy="2" r="2" fill="#C4C4C4" />
                              <circle cx="2" cy="8" r="2" fill="#C4C4C4" />
                              <circle cx="2" cy="15" r="2" fill="#C4C4C4" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                    <h4 className="_feed_inner_timeline_post_title mt-3">{post.text_content || "-No content available"}</h4>
                    {post.image_url && (
                      <div className="_feed_inner_timeline_image mt-2">
                        <img src={post.image_url} alt="Attachment" className="_time_img" />
                      </div>
                    )}
                  </div>

                  {/* Reaction Meta counts */}
                  <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div 
                      className="_feed_inner_timeline_total_reacts_image" 
                      onClick={() => handleGetPostEngagement(post.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <img src="/assets/images/react_img1.png" alt="Image" className="_react_img1" />
                      <img src="/assets/images/react_img2.png" alt="Image" className="_react_img" />
                      <p className="_feed_inner_timeline_total_reacts_para">
                        {post.likes_count || 0} Likes
                      </p>
                    </div>
                    <div className="_feed_inner_timeline_total_reacts_txt">
                      <p className="_feed_inner_timeline_total_reacts_para1" onClick={() => handleLoadComments(post.id)} style={{ cursor: 'pointer' }}>
                        <a href="#0" onClick={(e) => e.preventDefault()}>
                          <span>{post.comments_count || 0}</span> Comments
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Likes, Comments & Share Reaction Actions Bar */}
                  <div className="_feed_inner_timeline_reaction">
                    <button 
                      onClick={() => handleToggleLikeOnPost(post.id)} 
                      className={`_feed_reaction ${post.is_liked_by_me ? '_feed_reaction_active' : ''}`}
                      style={{ background: 'none', border: 'none' }}
                    >
                      <span className="_feed_inner_timeline_reaction_link"> 
                        <span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={post.is_liked_by_me ? "#1890FF" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-thumbs-up _mar_img" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
                            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                          </svg>
                          {post.is_liked_by_me ? 'Liked' : 'Like'}
                        </span>
                      </span>
                    </button>

                    <button 
                      onClick={() => handleLoadComments(post.id)}
                      className="_feed_inner_timeline_reaction_comment _feed_reaction"
                      style={{ background: 'none', border: 'none' }}
                    >
                      <span className="_feed_inner_timeline_reaction_link"> 
                        <span>
                          <svg className="_reaction_svg" xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21">
                            <path stroke="#000" d="M1 10.5c0-.464 0-.696.009-.893A9 9 0 019.607 1.01C9.804 1 10.036 1 10.5 1v0c.464 0 .696 0 .893.009a9 9 0 018.598 8.598c.009.197.009.429.009.893v6.046c0 1.36 0 2.041-.317 2.535a2 2 0 01-.602.602c-.494.317-1.174.317-2.535.317H10.5c-.464 0-.696 0-.893-.009a9 9 0 01-8.598-8.598C1 11.196 1 10.964 1 10.5v0z"/>
                            <path stroke="#000" strokeLinecap="round" strokeLinejoin="round" d="M6.938 9.313h7.125M10.5 14.063h3.563"/>
                          </svg>                                                      
                          View Comments
                        </span>
                      </span>
                    </button>

                    <button className="_feed_inner_timeline_reaction_share _feed_reaction" style={{ background: 'none', border: 'none' }}>
                      <span className="_feed_inner_timeline_reaction_link"> 
                        <span>
                          <svg className="_reaction_svg" xmlns="http://www.w3.org/2000/svg" width="24" height="21" fill="none" viewBox="0 0 24 21">
                            <path stroke="#000" strokeLinejoin="round" d="M23 10.5L12.917 1v5.429C3.267 6.429 1 13.258 1 20c2.785-3.52 5.248-5.429 11.917-5.429V20L23 10.5z"/>
                          </svg>                                                 
                          Share
                        </span>
                      </span>
                    </button>
                  </div>

                  {/* Active Comments Panel */}
                  {activeComments[post.id] && (
                    <div className="px-4 mt-3">
                      {activeComments[post.id].map((comment) => (
                        <div key={comment.id} className="mb-3">
                          
                          {/* Top-Level Comment Row */}
                          <div className="bg-light p-2 rounded d-flex gap-2 align-items-start" style={{ borderLeft: '3px solid #007bff' }}>
                            <img 
                              src={comment.user?.profile_image_url || DEFAULT_AVATAR} 
                              onError={(e) => e.target.src = DEFAULT_AVATAR} 
                              style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                              alt="Avatar" 
                            />
                            <div className="w-100">
                              <div>
                                <strong>{comment.user ? `${comment.user.first_name} ${comment.user.last_name}` : 'User'}: </strong>
                                <span>{comment.text_content}</span>
                              </div>
                              
                              {/* Top-Level Actions */}
                              <div className="text-muted mt-1" style={{ fontSize: '11px' }}>
                                <span className="me-3" style={{ cursor: 'pointer', fontWeight: comment.is_liked_by_me ? 'bold' : 'normal', color: comment.is_liked_by_me ? '#007bff' : 'inherit' }} onClick={() => handleToggleLikeOnComment(post.id, comment.id)}>
                                  {comment.is_liked_by_me ? 'Unlike' : 'Like'} ({comment.likes_count || 0})
                                </span>
                                <span className="me-3" style={{ cursor: 'pointer', fontWeight: '500' }} onClick={() => setActiveReplyBoxId(activeReplyBoxId === comment.id ? null : comment.id)}>
                                  Reply
                                </span>
                                <span style={{ cursor: 'pointer' }} onClick={() => handleGetCommentEngagement(comment.id)}>
                                  View Engagement
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Nested Replies Loop */}
                          {comment.replies && comment.replies.length > 0 && (
                            <div className="ms-5 mt-2 ps-2" style={{ borderLeft: '2px solid #e4e6eb' }}>
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="bg-light p-2 rounded mb-2 d-flex gap-2 align-items-start" style={{ scale: '0.95' }}>
                                  <img 
                                    src={reply.user?.profile_image_url || DEFAULT_AVATAR} 
                                    onError={(e) => e.target.src = DEFAULT_AVATAR} 
                                    style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
                                    alt="Reply Avatar" 
                                  />
                                  <div className="w-100">
                                    <div>
                                      <strong>{reply.user ? `${reply.user.first_name} ${reply.user.last_name}` : 'User'}: </strong>
                                      <span>{reply.text_content}</span>
                                    </div>
                                    <div className="text-muted mt-1" style={{ fontSize: '10px' }}>
                                      <span className="me-3" style={{ cursor: 'pointer', fontWeight: reply.is_liked_by_me ? 'bold' : 'normal', color: reply.is_liked_by_me ? '#007bff' : 'inherit' }} onClick={() => handleToggleLikeOnComment(post.id, reply.id)}>
                                        {reply.is_liked_by_me ? 'Unlike' : 'Like'} ({reply.likes_count || 0})
                                      </span>
                                      <span style={{ cursor: 'pointer' }} onClick={() => handleGetCommentEngagement(reply.id)}>
                                        View Engagement
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Inline Reply Entry Box */}
                          {activeReplyBoxId === comment.id && (
                            <div className="input-group mt-2 ms-5 w-auto">
                              <input 
                                type="text" 
                                className="form-control form-control-sm" 
                                placeholder="Write a reply..."
                                value={replyInputs[comment.id] || ''}
                                onChange={(e) => setReplyInputs({ ...replyInputs, [comment.id]: e.target.value })}
                                style={{ fontSize: '13px' }}
                              />
                              <button className="btn btn-secondary btn-sm" type="button" onClick={() => handleAddComment(post.id, comment.id)}>
                                Reply
                              </button>
                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  )}

                  {/* Main Top-Level Comment Entry Field */}
                  <div className="_feed_inner_timeline_cooment_area px-4 mt-2"> 
                    <div className="_feed_inner_comment_box">
                      <div className="_feed_inner_comment_box_form" style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                        <div className="_feed_inner_comment_box_content" style={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
                          <div className="_feed_inner_comment_box_content_image" style={{ marginRight: '10px' }}>
                            <img src="/assets/images/txt_img.png" onError={(e) => e.target.src = DEFAULT_AVATAR} alt="" className="_comment_img" />
                          </div>
                          <div className="_feed_inner_comment_box_content_txt" style={{ flexGrow: 1 }}>
                            <input 
                              type="text" 
                              className="form-control" 
                              placeholder="Write a comment..." 
                              value={commentInputs[post.id] || ''}
                              onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                              style={{ borderRadius: '6px', fontSize: '14px', border: '1px solid #E4E6EB', padding: '8px 12px' }}
                            />
                          </div>
                        </div>
                        <div className="_feed_inner_comment_box_icon" style={{ marginLeft: '10px' }}>
                          <button type="button" onClick={() => handleAddComment(post.id)} className="btn btn-primary btn-sm" style={{ borderRadius: '6px' }}>
                            Comment
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              ))
            )}

            {isFetchingMore && (
              <div className="text-center p-3 bg-white _b_radious6 _mar_b16" style={{ fontWeight: '500', color: '#666' }}>
                Loading more posts...
              </div>
            )}

          </div>
        </div>
      </div>
      {/* Layout Middle */}

      {/* Engagement Likers Modal */}
      {showEngagementModal && (
        <div 
          className="modal fade show" 
          style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }} 
          tabIndex="-1"
          onClick={() => setShowEngagementModal(false)}
        >
          <div className="modal-dialog modal-dialog-centered modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content" style={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
              <div className="modal-header py-2 px-3" style={{ borderBottom: '1px solid #E4E6EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h5 className="modal-title" style={{ fontSize: '15px', fontWeight: '600', margin: 0 }}>{engagementTitle}</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowEngagementModal(false)}
                  style={{ border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer', padding: '0 4px' }}
                >✕</button>
              </div>
              <div className="modal-body p-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {engagementUsers.length === 0 ? (
                  <p className="text-muted text-center mb-0" style={{ fontSize: '13px' }}>No likes yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {engagementUsers.map((user) => (
                      <div key={user.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img 
                          src={user.profile_image_url || DEFAULT_AVATAR} 
                          onError={(e) => e.target.src = DEFAULT_AVATAR}
                          alt="Avatar" 
                          style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <span style={{ fontSize: '13px', fontWeight: '500', color: '#050505' }}>
                          {user.first_name} {user.last_name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}