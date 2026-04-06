<script>
import firestore from '../firebase/init';

export default {
  data() {
    return {
      messages: [],
      newMessage: ''
    };
  },
  created() {
    this.loadMessages();
  },
  methods: {
    loadMessages() {
      firestore.collection('messages').orderBy('timestamp').onSnapshot(snapshot => {
        this.messages = snapshot.docs.map(doc => ({
          id: doc.id,
          text: doc.data().text,
          timestamp: doc.data().timestamp.toDate()
        }));
      });
    },
    sendMessage() {
      if (this.newMessage.trim()) {
        const message = {
          text: this.newMessage,
          timestamp: firebase.firestore.FieldValue.serverTimestamp()
        };
        firestore.collection('messages').add(message);
        this.newMessage = ''; // Reset input field
      }
    }
  }
};
</script>
