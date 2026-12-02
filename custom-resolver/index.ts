import type { GraphQLSchema } from "graphql";
import { mergeSchemas } from "@graphql-tools/schema";
import { redeemUserVerificationToken } from "./redeemUserVerificationToken";
import { resendUserVerificationToken } from "./resendUserVerificationToken";
import { addToCart } from "./addToCart";
import { removeFromCart } from "./removeFromCart";
import { checkOut } from "./checkOut";
import { registerUser } from "./registerUser";
import { authorizedUser } from "./authorizedUser";
import { uploadImageCustomization } from "./uploadImageCustomization";
import { increaseCartItem } from "./increaseCartItem";
import { decreaseCartItem } from "./decreaseCartItem";
import { isEmailInUse } from "./isEmailInUse";
import { isPhoneNumberInUse } from "./isPhoneNumberInUse";
import { queryCart } from "./queryCart";
import { queryAuthorizedUser } from "./queryAuthorizedUser";
import { connectCartToUser } from "./connectCartToUser";
import { sendPasswordResetToken } from "./sendPasswordResetToken";
import { validatePasswordResetToken } from "./validatePasswordResetToken";
import { updatePassword } from "./updatePassword";
import { querySimilarProducts } from "./querySimilarProducts";
import { requestCall } from "./requestCall";
import { requestForCustomCake } from "./requestForCustomCake";
import { requestForCooperation } from "./requestForCooperation";

export const customExtendResolvers = (baseSchema: GraphQLSchema) => {
  return mergeSchemas({
    schemas: [baseSchema],
    typeDefs: `
    scalar DateTime

    type VerifyUserResponse {
      status: Boolean
      message: String
    }
    
    input OrderReceiverInput {
      name: String!
      phoneNumber: String!
    }

    input RegisterUserInput {
     name: String!
     email: String!
     password: String!
     phoneNumber: String!
    }

    input RequestForCooperationInput {
     email: String!
     company: String!
     message: String!
     phoneNumber: String
    }

    input RequestForCustomCakeInput {
      shape: String!
      filling: String!
      stackLevel: String!
      guestNum: String!
      colorPallete: String!
      allergies: String!
      textDescription: String!
      decorations: String!
      refPhoto: [Upload!]
      eventDate: String!
      occassion: String!
      name: String!
      phoneNumber: String!
      address: String!
    }
    
    type RequestForCustomCakeRespone {
      status: String
    }

    input CustomizationInput {
      optionId: String!
      valueId: String!
      inscriptionText: String
      imagesId: [String!]
    }

    input CompositionOptionInput {
      productId: String!
      quantity: Int!
    }
    
    type Query {
      queryCart: Cart
      isEmailInUse(email: String!): Boolean!
      isPhoneNumberInUse(phoneNumber: String!): Boolean!
      queryAuthorizedUser: User
      validatePasswordResetToken(token: String!, email: String!): Boolean!
      querySimilarProducts(productSlug: String!): [Product!]!
    }

    type Mutation {
        authorizedUser(email: String!, password: String!): User!
        redeemUserVerificationToken(token: String!, email: String!): VerifyUserResponse!
        resendUserVerificationToken(email: String!): String!
        sendPasswordResetToken(email: String!): String!
        updatePassword(token: String!, email: String!, newPassword: String!): User!
        addToCart(productId: String!, variantId: String!, customizations: [CustomizationInput!], compositionOptions: [CompositionOptionInput!], toppingOptionId: String): Cart!
        increaseCartItem(cartItemId: String!): Cart!
        decreaseCartItem(cartItemId: String!): Cart
        removeFromCart(cartItemId: String!): Cart
        connectCartToUser(userId: String!): Cart
        checkOut(deliveryAddressId: String, shippingCost: Int!, paymentMethod: String!, deliveryOption: String!, deliveryDate: DateTime!,  customerNote: String, orderReceiver: OrderReceiverInput): Payment!
        registerUser(registerData: RegisterUserInput!): User!
        uploadImageCustomization(files: [Upload!]!): [CustomizeImage!]!
        requestCall(name: String!, phoneNumber: String!): String!
        requestForCooperation(requestInput: RequestForCooperationInput!): String!
        requestForCustomCake(requestForCustomCakeInput: RequestForCustomCakeInput!): RequestForCustomCakeRespone!
    }
    `,

    resolvers: {
      Mutation: {
        redeemUserVerificationToken,
        resendUserVerificationToken,
        increaseCartItem,
        addToCart,
        removeFromCart,
        decreaseCartItem,
        checkOut,
        registerUser,
        authorizedUser,
        uploadImageCustomization,
        connectCartToUser,
        sendPasswordResetToken,
        updatePassword,
        requestCall,
        requestForCooperation,
        requestForCustomCake,
      },

      Query: {
        queryCart,
        isEmailInUse,
        isPhoneNumberInUse,
        queryAuthorizedUser,
        validatePasswordResetToken,
        querySimilarProducts,
      },
    },
  });
};
