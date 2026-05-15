const typeDefs = `#graphql

  type Query{
    #listOfApis(GET)
    users: [User]!
    user(_id:ID!):User
    comments: [Comment]!
    comment(_id:ID!):Comment
    posts: [Post]
    post(_id:ID!): Post
  }

    type Mutation{
    register(user:UserInput):User
    login(user:UserInput):String
    # //user
    addUser(user: UserInput):User
    updateUser(_id:ID, user:UserInput): User
    deleteUser(_id:ID):String

    # //Post
    addPost(userid:ID, post: PostInput):Post
    updatePost(id:ID, post:PostInput): Post
    deletePost(id:ID):String

   # //Comment
    addComment(postid:ID, comment: CommentInput):Comment
    updateComment(id:ID, comment:CommentInput): Comment
    deleteComment(id:ID):String
  }




  # //user
  input UserInput{
    _id: ID
    name: String
    username: String
    password: String
    email: String
    address: AddressInput
    phone: String
  #   website: String
  #   company: CompanyInput
  }
  input AddressInput {
    street: String
    city: String
    # suite: String
    # zipcode: String
    # geo: GeoInput
  }

  # input GeoInput {
  #   lat: String
  #   lng: String
  # }
  
  # input CompanyInput{
  #   name: String
  #   catchPhrase: String
  #   bs:String
  # }


  # //post
  input PostInput{
    userId:ID
    _id: ID
    title:String
    body: String
  }

  # //comment
  input CommentInput{
    postId:ID
    _id: ID
    name:String
    email: String
    body:String
  }




  type User {
    _id: ID
    name: String
    username: String
    password: String
    email: String
    address: Address
    phone: String
    # website: String
    # company: Company
    posts: [Post]
  }

  type Address {
    street: String
    city: String
    # suite: String
    # zipcode: String
    # geo: Geo
  }

  # type Geo {
  #   lat: String
  #   lng: String
  # }
  # type Company{
  #   name: String
  #   catchPhrase: String
  #   bs:String
  # }
  
  type Comment{
    postId:ID
    _id: ID
    name:String
    email: String
    body:String
    posts:[Post]
  }

  type Post{
    userId:ID
    _id: ID
    title:String
    body: String
    users:[User]
    comments:[Comment]
  }

  `;

export default typeDefs;
