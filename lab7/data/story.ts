
export type StoryNode = {
  storyText: string;
  choice1: string;
  next1: number;
  choice2: string;
  next2: number;
};

export const storyData: StoryNode[] = [
  {
    storyText:
      "Bạn đang trên một chuyến tàu thám hiểm thì bất ngờ phát hiện một thành phố cổ nằm sâu dưới đáy biển. Ánh sáng xanh phát ra từ những tòa nhà khiến bạn tò mò.",
    choice1: "Bơi về phía thành phố",
    next1: 1,
    choice2: "Khám phá một hang động gần đó",
    next2: 2,
  },
  {
    storyText:
      "Bạn tiến đến cổng thành phố. Hai bức tượng đá khổng lồ đứng hai bên cổng, trên tay cầm những chiếc đinh ba cổ.",
    choice1: "Tìm cách mở cổng",
    next1: 3,
    choice2: "Đi vòng quanh thành phố",
    next2: 4,
  },
  {
    storyText:
      "Trong hang động, bạn tìm thấy một chiếc rương phát sáng. Bên cạnh nó có một con rùa biển kỳ lạ đang quan sát bạn.",
    choice1: "Tiến lại gần con rùa",
    next1: 5,
    choice2: "Mở chiếc rương",
    next2: 6,
  },
  {
    storyText:
      "Cánh cổng từ từ mở ra. Một luồng ánh sáng vàng xuất hiện, để lộ con đường dẫn đến cung điện ở trung tâm thành phố.",
    choice1: "Đi vào cung điện",
    next1: 7,
    choice2: "Kiểm tra những ký hiệu trên cổng",
    next2: 4,
  },
  {
    storyText:
      "Bạn tìm thấy một quảng trường rộng lớn với đài phun nước đã ngừng hoạt động. Ở giữa quảng trường có một viên ngọc màu xanh.",
    choice1: "Nhặt viên ngọc lên",
    next1: 8,
    choice2: "Tiếp tục tìm đường đến cung điện",
    next2: 7,
  },
  {
    storyText:
      "Con rùa bất ngờ lên tiếng: \"Ta là người bảo vệ thành phố này. Chỉ người có trái tim chân thành mới có thể khám phá bí mật nơi đây.\"",
    choice1: "Nhờ con rùa dẫn đường",
    next1: 7,
    choice2: "Từ chối và tự khám phá",
    next2: 6,
  },
  {
    storyText:
      "Khi mở chiếc rương, bạn phát hiện một bản đồ cổ. Tuy nhiên, bản đồ bắt đầu phát sáng và những con đường trên đó liên tục thay đổi.",
    choice1: "Làm theo bản đồ",
    next1: 8,
    choice2: "Quay lại tìm con rùa",
    next2: 5,
  },
  {
    storyText:
      "Bạn đến được cung điện trung tâm. Trên ngai vàng có một chiếc vương miện bằng ngọc trai đang phát sáng.",
    choice1: "Đặt tay lên vương miện",
    next1: 9,
    choice2: "Quan sát căn phòng trước",
    next2: 10,
  },
  {
    storyText:
      "Viên ngọc trong tay bạn phát ra ánh sáng mạnh. Một giọng nói vang lên: \"Ngươi có muốn khôi phục thành phố đã ngủ quên hàng nghìn năm không?\"",
    choice1: "Đồng ý khôi phục thành phố",
    next1: 11,
    choice2: "Từ chối và tìm đường trở về",
    next2: 10,
  },
  {
    storyText:
      "Bạn đội chiếc vương miện lên đầu. Một nguồn năng lượng cổ xưa thức tỉnh và trao cho bạn quyền kiểm soát thành phố. Bạn trở thành vị vua mới của đại dương.",
    choice1: "Bắt đầu lại cuộc phiêu lưu",
    next1: -1,
    choice2: "",
    next2: -1,
  },
  {
    storyText:
      "Bạn phát hiện một cánh cửa bí mật phía sau ngai vàng. Bên trong là một cỗ máy cổ đại có khả năng đưa bạn trở về mặt đất.",
    choice1: "Kích hoạt cỗ máy",
    next1: 11,
    choice2: "Ở lại khám phá thành phố",
    next2: 9,
  },
  {
    storyText:
      "Ánh sáng lan tỏa khắp thành phố. Những tòa nhà cổ được hồi sinh, sinh vật biển quay trở lại. Thành phố dưới đáy biển đã thức tỉnh. Bạn được người dân nơi đây xem như vị cứu tinh.",
    choice1: "Chơi lại với lựa chọn khác",
    next1: -1,
    choice2: "",
    next2: -1,
  },
];
