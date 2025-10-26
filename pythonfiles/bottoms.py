from clothingitem import ClothingItem
class Bottoms(ClothingItem):
    def find_compatibility(self, cat1_list, cat2_list, cat3_list):
        #update the score
        '''
        Rules:
        1.  one fit should go with one relaxed
        2. two or three should share the same tone
        3. keep all in roughly the same formality range
        '''
        comp_list = []
        for i in range(3):
            if (i == 0):
                 #cat 1: overtops
                comp_list = cat1_list
            elif (i == 1):
                 #cat 1: bottoms
                comp_list = cat2_list
            else:
                 #cat 1: shoes
                comp_list = cat3_list
            
            for j in range(len(comp_list)):
                #rule 1:
                if(comp_list[j] != "" ): #don't compare shoe fitment
                    if (self._fitment == comp_list[j].fitment):
                        self._compatability[i][j] -= 10
                #rule 2:
                if (self._color_tone != comp_list[j]._color_tone):
                    self._compatability[i][j] -= 15
                #rule 3:
                if (self._formality != comp_list[j]._formality):
                    self._compatability[i][j] -= 20

                if(self._compatability[i][j] < 0):
                    self._compatability[i][j] = 0